const db=require('../lib/store')
const {load}=require('../lib/editor')
const fs=require('node:fs')
const {render}=require('../lib/editor')
async function generate($,fa,format){
 $('html').attr({lang:fa?'fa':'en',dir:fa?'rtl':'ltr'})
 $('[data-en][data-fa]').each((i,e)=>$(e).text($(e).attr(fa?'data-fa':'data-en')))
 $('script,link,header,footer,nav').remove()
 if(format==='docx'){
 const {Document,Packer,Paragraph,TextRun}=require('docx')
 const children=$('main').children().toArray().flatMap(e=>e.name==='ul'?$(e).children().toArray():[e]).map(e=>{
 const heading=/^h/.test(e.name)
 return new Paragraph({bidirectional:fa,alignment:fa?'right':'left',keepNext:heading,spacing:{after:65,before:heading?90:0},children:[new TextRun({text:$(e).text().replace(/\s+/g,' ').trim(),bold:heading,font:'Arial',rightToLeft:fa,size:e.name==='h1'?32:heading?22:20})]})
 })
 const margin={top:650,bottom:650,left:800,right:800}
 return Packer.toBuffer(new Document({sections:[{properties:{page:{margin}},children}]}))
 }
 const base=process.cwd()
 const css=fs.readFileSync(base+'/assets/fonts.css','utf8').replace(/url\((dm|fa).woff2\)/g,(_,name)=>'url(data:font/woff2;base64,'+fs.readFileSync(base+'/assets/'+name+'.woff2').toString('base64')+')')
 $('head').append('<style>'+css+fs.readFileSync(base+'/resume-2026.css','utf8')+'</style>')
 const chrome=(await import('@sparticuz/chromium')).default
 const browser=await require('playwright-core').chromium.launch(process.platform==='win32'?{channel:'chrome'}:{args:chrome.args,executablePath:await chrome.executablePath(),headless:true})
 try{
 const p=await browser.newPage()
 await p.route('**/*',route=>route.abort())
 await p.emulateMedia({media:'print'})
 await p.setContent($.html())
 await p.evaluate(()=>document.fonts.ready)
 return await p.pdf({format:'A4',preferCSSPageSize:true,tagged:true})
 }finally{await browser.close()}
}
module.exports=async(req,res)=>{
 const file=req.query.file
 if(typeof file!=='string'||!/^MBZ-(fa|en)\.(pdf|docx)$/.test(file))return res.status(400).end()
 const format=file.split('.')[1],html=render('resume',(await db.state()).live)
 const path='exports/'+db.hash(html)+'/'+file
 let bytes
 const cached=await db.read(path)
 if(cached)bytes=Buffer.from(await new Response(cached.stream).arrayBuffer())
 else{
 bytes=await generate(load(html),file.includes('-fa'),format)
 await db.write(path,bytes,{allowOverwrite:true,ttlDays:30})
 }
 res.setHeader('Content-Type',format==='pdf'?'application/pdf':'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
 res.setHeader('Content-Disposition','attachment; filename="'+file+'"')
 res.end(bytes)
}
