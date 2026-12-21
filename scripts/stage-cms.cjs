const fs=require('node:fs'),path=require('node:path')
const target=process.argv[2]
if(!target||path.basename(target)!=='cms-public')throw Error('Specify cms-public staging directory')
fs.mkdirSync(target,{recursive:true})
const pages={}
for(const f of fs.readdirSync('.')){
 if(f.endsWith('.html')&&f!=='admin.html')pages[f.slice(0,-5)]=fs.readFileSync(f,'utf8')
}
fs.writeFileSync('lib/pages.json',JSON.stringify(pages))
for(const f of ['admin.html','admin.js','assets','lib','api','package.json','package-lock.json','vercel.json','robots.txt','site.webmanifest','favicon.svg','favicon.ico','profile.webp','portfolio-2026.css','portfolio-2026.js','resume-2026.css','articles.css','articles.js','styles.css','script.js']){
 fs.cpSync(f,path.join(target,f),{recursive:true})
}


require('esbuild').buildSync({
 entryPoints:['lib/editor.js'],platform:'node',format:'cjs',bundle:true,target:'node22',
 outfile:path.join(target,'lib/editor.js'),external:['undici','sanitize-html'],minify:true
})
