import express from 'express';
import book from './lib/book.js';
import {health} from './lib/health.js';
const app=express();
app.disable('x-powered-by');
app.set('trust proxy',true);
app.post('/api/book',express.json({limit:'20kb'}),book);
app.get('/api/health',async(req,res)=>{res.set('Cache-Control','no-store');res.json(await health())});
if(process.env.VERCEL)app.get('/',(req,res)=>res.redirect(302,'/index.html'));
app.use(express.static('public',{extensions:['html']}));
if(!process.env.VERCEL){const port=Number(process.env.PORT||3000);app.listen(port,()=>console.log(`Velosite running at http://localhost:${port}`))}
export default app;
