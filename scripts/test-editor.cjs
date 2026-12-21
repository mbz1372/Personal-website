const assert=require('node:assert/strict')
const {catalog,render,valid}=require('../lib/editor')
const {load}=require('cheerio')
const post={type:'project',slug:'my-project',title:'<script>alert(1)</script>',fa:'عنوان',body:'Example',faBody:'',photo:''}
const data={entries:[post],edits:{about:{f0:'About test'}}}
assert(valid(data))
for(const page of Object.keys(catalog))assert(render(page,data).includes('<html'))
assert.equal(load(render('about',data))('title').text(),'About test')
assert(render('projects',data).includes('entry-my-project.html'))
assert(!render('articles',data).includes('entry-my-project.html'))
const entry=load(render('entry-my-project',data))
assert.equal(entry('h1').text(),post.title)
assert.equal(entry('script').filter((i,e)=>entry(e).text().includes('alert(1)')).length,0)
assert(!valid({...data,entries:[post,post]}))
assert(!valid({...data,entries:[{...post,slug:'../oops'}]}))
const link=Object.keys(catalog.index).find(k=>catalog.index[k].type==='link')
assert(!valid({...data,edits:{index:{[link]:'javascript:example()'}}}))
console.log('Editor checks passed')

