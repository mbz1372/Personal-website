module.exports=(req,res)=>{
 const event=req.query.name
 if(req.method!=='POST'||req.headers.origin!=='https://mbzolfaghari.ir'||!['contact','meeting','linkedin','email','phone','download-fa-pdf','download-en-pdf','download-fa-docx','download-en-docx'].includes(event))return res.status(400).end()
 require('../lib/metrics')(req,'event-'+event)
 res.status(204).end()
}
