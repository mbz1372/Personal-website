const assert=require('node:assert/strict')
const {render,valid}=require('../lib/editor')
const db=require('../lib/store')
const data={entries:[{type:'article',title:'Test',slug:'test',body:'## Demo\n\n| A | B |\n|---|---|\n|1|2|\n<script>bad()</script>',fa:'',faBody:'',photo:''}],edits:{}}
assert(valid(data))
const article=render('entry-test',data)
assert(article.includes('<table>')&&!require("cheerio").load(article)('main').text().includes('bad()'))
assert(render('hire',data).includes('data-rows'))
assert(render('index',data).includes('hire.html'))
db.state=async()=>({live:data})
db.read=async()=>null
db.write=async()=>{}
;(async()=>{
for(const lang of ['fa','en'])for(const ext of ['pdf','docx']){
const file='MBZ-'+lang+'.'+ext
await require('../api/resume')({query:{file}},{setHeader(){},end(bytes){
assert(bytes.length>4000)
console.log(file,bytes.length,ext==='pdf'?bytes.toString('latin1').match(/\/Type\s*\/Page\b/g).length:'')
}})
}
})()
