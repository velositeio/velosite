try{process.loadEnvFile()}catch{}
const {default:express}=await import('express');
const {default:book}=await import('./api/book.js');
const app=express(),port=Number(process.env.PORT||3000);
app.disable('x-powered-by');
app.set('trust proxy',true);
app.post('/api/book',express.json({limit:'20kb'}),book);
app.use(express.static('public',{extensions:['html']}));
app.listen(port,()=>console.log(`Velosite running at http://localhost:${port}`));
