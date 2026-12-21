const fs=require('fs'),http=require('http'),path=require('path'),{randomBytes}=require('crypto'),{execFileSync,execFile}=require('child_process')
const root=path.dirname(__dirname),key=randomBytes(32).toString('hex')
process.chdir(root)
const store=path.join(process.env.LOCALAPPDATA,'MBZPortfolioEditor')
fs.mkdirSync(store,{recursive:true})
const file=path.join(store,'draft.json')
const pages=fs.readdirSync(root).filter(x=>x.endsWith('.html'))
const files=[...pages,'portfolio-2026.js','portfolio-2026.css','resume-2026.css','profile.webp','favicon.ico','favicon.svg','site.webmanifest','sitemap.xml','robots.txt',...fs.readdirSync('assets').filter(x=>!['studio.webp','social.jpg','share.jpg'].includes(x)).map(x=>'assets/'+x)]
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>')
const fields={}
function render(page,values){
 let n=0
 const add=(en,fa,meta=false)=>{
 const id=page+'-'+n++
 fields[id]={page,en:decode(en),fa:decode(fa),meta}
 return values[id]||fields[id]
 }
 return fs.readFileSync(page,'utf8').replace(/data-en="([^"]*)" data-fa="([^"]*)"([^>]*)>[^<]*/g,(_,a,b,tail)=>{
 const {en,fa}=add(a,b)
 return 'data-en="'+esc(en)+'" data-fa="'+esc(fa)+'"'+tail+'>'+esc(en)
 }).replace(/<meta name="description" content="([^"]*)">/,(_,v)=>'<meta name="description" content="'+esc(add(v,'',true).en)+'">')
}
pages.forEach(p=>render(p,{}))
let draft=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)): {},dir,origin
const history=()=>fs.readdirSync(store).filter(x=>/^\d+\.json$/.test(x)).sort().reverse().slice(0,20)
function save(v){
 for(const [id,val] of Object.entries(v)){
 if(!Object.hasOwn(fields,id)||typeof val.en!=='string'||typeof val.fa!=='string'||val.en.length+val.fa.length>8000)throw Error('Invalid field')
 }
 if(JSON.stringify(draft)!==JSON.stringify(v)){
 fs.writeFileSync(path.join(store,Date.now()+'.json'),JSON.stringify(draft))
 fs.writeFileSync(file+'.tmp',JSON.stringify(v));fs.renameSync(file+'.tmp',file)
 draft=v;dir=null
 }
}
function build(){
 const dest=fs.mkdtempSync(path.join(store,'preview-'))
 fs.mkdirSync(path.join(dest,'assets'))
 for(const f of files){
 const out=path.join(dest,f)
 if(pages.includes(f))fs.writeFileSync(out,render(f,draft))
 else fs.copyFileSync(f,out)
 }
 const opts={cwd:dest,timeout:60000,windowsHide:true}
 execFileSync(process.execPath,[path.resolve('scripts/pdf.cjs')],opts)
 execFileSync(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe'),[path.resolve('scripts/word.py')],opts)
 dir=dest
}
function publish(){
 if(!dir)throw Error('Preview first')
 const run=args=>execFileSync('cmd.exe',['/d','/c','npx --yes vercel '+args+' --scope mbz1372s-projects'],{cwd:dir,encoding:'utf8',timeout:150000,windowsHide:true})
 run('link --yes --project personal-website')
 const log=run('deploy --prod --yes')
 const host=log.match(/personal-website-[a-z0-9]+-mbz1372s-projects\.vercel\.app/)?.[0]
 if(!host)throw Error('Check Vercel deployment')
 run('alias set '+host+' mbzolfaghari.ir')
 return host
}
const server=http.createServer(async(req,res)=>{
 const send=(code,data,type='application/json')=>{res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"frame-ancestors 'self'"});res.end(data)}
 if('http://'+req.headers.host!==origin)return send(403,'{}')
 const url=req.url.split('?')[0]
 if(url==='/')return send(200,fs.readFileSync(path.join(__dirname,'index.html')),'text/html; charset=utf-8')
 const f=url.slice(1)
 if(dir&&files.includes(f))return send(200,fs.readFileSync(path.join(dir,f)),({html:'text/html; charset=utf-8',css:'text/css',js:'application/javascript',woff2:'font/woff2',webp:'image/webp',svg:'image/svg+xml',pdf:'application/pdf',jpg:'image/jpeg'})[f.split('.').pop()]||'application/octet-stream')
 if(req.method!=='POST'||req.headers.origin!==origin||req.headers.authorization!==key)return send(403,'{}')
 try{
 let buf=''
 req.setEncoding('utf8')
 for await(const part of req){buf+=part;if(buf.length>2000000)throw Error('Too large')}
 const body=JSON.parse(buf)
 let published
 if(url==='/restore'&&history().includes(body.id))save(JSON.parse(fs.readFileSync(path.join(store,body.id))))
 if(url==='/preview')dir=null; if(url==='/save'||url==='/preview'){save(body);if(url==='/preview')build()}
 if(url==='/publish'&&body.confirm===true)published=publish()
 send(200,JSON.stringify({fields,draft,history:history(),published,ready:!!dir}))
 }catch(e){console.error(e.message);send(500,JSON.stringify({error:'عملیات کامل نشد. گزارش پنجرهٔ اجرا و طول رزومه را بررسی کنید.'}))}
})
server.listen(0,'127.0.0.1',()=>{
 origin='http://127.0.0.1:'+server.address().port
 const link=origin+'/#'+key
 if(process.env.MBZ_TEST) console.log(link)
 else execFile('rundll32.exe',['url.dll,FileProtocolHandler',link])
})
