import {validate} from '../lib/validate.js';
import {insertBooking,updateBooking} from '../lib/db.js';
import {send} from '../lib/mailer.js';
import {clientEmail,ownerEmail} from '../lib/templates.js';
import {cfg} from '../lib/config.js';
const hits=new Map();
const limited=ip=>{const now=Date.now(),h=(hits.get(ip)||[]).filter(t=>now-t<36e5);h.push(now);hits.set(ip,h);return h.length>5};
const makeRef=()=>'VS-'+Date.now().toString(36).slice(-5).toUpperCase()+Math.random().toString(36).slice(2,5).toUpperCase();
export default async function handler(req,res){
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false,error:'Method not allowed.'})}
  let body=req.body;
  if(typeof body==='string'){try{body=JSON.parse(body)}catch{body={}}}
  const ip=String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'').split(',')[0].trim();
  if(limited(ip))return res.status(429).json({ok:false,error:'Too many bookings from this connection. Please try again later.'});
  const v=validate(body);
  if(v.spam)return res.status(200).json({ok:true,ref:makeRef(),emailSent:false});
  if(v.err)return res.status(400).json({ok:false,error:Object.values(v.err).join(' '),fields:v.err});
  const b={...v.data,ref:makeRef()};
  try{
    await insertBooking({ref:b.ref,name:b.name,email:b.email,business:b.business||null,plan:b.plan,currency:b.currency||null,price_shown:b.price||null,call_date:b.date,call_time:b.time,timezone:b.timezone||null,message:b.message||null,source:String(req.headers.referer||'').slice(0,200)||null});
  }catch(e){console.error('[db]',e);return res.status(500).json({ok:false,error:'We could not save your booking. Please try again, or email us.'})}
  const [toClient,toOwner]=await Promise.allSettled([
    send({to:b.email,replyTo:cfg.owner.email,...clientEmail(b)}),
    send({to:cfg.owner.email,replyTo:b.email,...ownerEmail(b)})
  ]);
  for(const r of [toClient,toOwner])if(r.status==='rejected')console.error('[mail]',r.reason);
  const emailSent=toClient.status==='fulfilled'&&toClient.value===true;
  await updateBooking(b.ref,{email_sent:emailSent});
  return res.status(200).json({ok:true,ref:b.ref,emailSent});
}
