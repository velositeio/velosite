import {createClient} from '@supabase/supabase-js';
import nodemailer from 'nodemailer';
import {cfg} from './config.js';
const role=k=>{try{return JSON.parse(Buffer.from(k.split('.')[1],'base64url').toString()).role}catch{return ''}};
export async function health(){
  const u=cfg.supabase.url,k=cfg.supabase.key,o={};
  o.supabaseUrl=!u?'MISSING: add SUPABASE_URL':/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(u)?'ok':'WRONG FORMAT: should look like https://xxxx.supabase.co';
  o.supabaseKey=!k?'MISSING: add SUPABASE_SERVICE_ROLE_KEY':k.startsWith('sb_publishable_')?'WRONG KEY: this is the publishable key, use the secret key':k.startsWith('sb_secret_')?(k.length<40?`CUT SHORT: only ${k.length} characters, copy it again with the copy icon`:'ok'):k.startsWith('eyJ')?(role(k)==='service_role'?'ok':`WRONG KEY: this is the ${role(k)||'unknown'} key, use the service_role key`):'UNKNOWN FORMAT: copy the secret key again';
  if(u&&k){try{const {error}=await createClient(u,k,{auth:{persistSession:false}}).from('bookings').select('ref',{head:true,count:'exact'});o.database=error?`ERROR: ${error.message||error.code||'unknown'}`:'ok'}catch(e){o.database=`ERROR: ${e.message}`}}
  if(!cfg.smtp.user||!cfg.smtp.pass)o.email='MISSING: add SMTP_USER and SMTP_PASS';
  else if(cfg.smtp.pass.length!==16)o.email=`WRONG: SMTP_PASS should be 16 letters, it has ${cfg.smtp.pass.length}`;
  else{try{await nodemailer.createTransport({host:cfg.smtp.host,port:cfg.smtp.port,secure:cfg.smtp.port===465,auth:{user:cfg.smtp.user,pass:cfg.smtp.pass}}).verify();o.email='ok'}catch(e){o.email=`ERROR: ${e.code||''} ${e.message}`.trim()}}
  o.siteUrl=cfg.site;
  return o;
}
