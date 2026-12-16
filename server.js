const express = require('express');
const app = express();
app.use(express.static('.'));
app.use(express.json());
let users = [];
let messages = [];
app.post('/api/register', (req,res)=>{
  let u = req.body;
  if(users.find(x=>x.phone===u.phone)) return res.json({ok:false, msg:'Namba imeshajisajili'});
  users.push(u);
  res.json({ok:true});
});
app.post('/api/login', (req,res)=>{
  let f = users.find(x=>x.phone===req.body.phone && x.pass===req.body.pass);
  if(!f) return res.json({ok:false});
  res.json({ok:true, user:f});
});
app.get('/api/messages', (req,res)=>res.json(messages));
app.post('/api/messages', (req,res)=>{
  // Siri - tunahifadhi tu meseji iliyo-encrypt, si tunasoma
  messages.push({user:req.body.user, text:req.body.text, time:Date.now()});
  if(messages.length>200) messages.shift();
  res.json({ok:true});
});
app.get('/', (req,res)=>res.sendFile(__dirname+'/index.html'));
let PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Server LIVE on '+PORT));