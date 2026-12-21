import nodemailer from 'nodemailer';
import {promises as fs} from 'node:fs';
import path from 'node:path';
import {cfg} from './config.js';
let tx;
const transport=()=>tx??=(cfg.smtp.user&&cfg.smtp.pass?nodemailer.createTransport({host:cfg.smtp.host,port:cfg.smtp.port,secure:cfg.smtp.port===465,auth:{user:cfg.smtp.user,pass:cfg.smtp.pass}}):null);
export async function send({to,subject,html,text,replyTo}){
  const t=transport();
  if(t){await t.sendMail({from:`"Velosite" <${cfg.smtp.user}>`,to,subject,html,text,replyTo});return true}
  if(cfg.dev){const dir=path.join(process.cwd(),'data','mail');await fs.mkdir(dir,{recursive:true});await fs.writeFile(path.join(dir,`${Date.now()}-${to.replace(/[^a-z0-9]/gi,'_')}.html`),html);console.log(`[mail preview saved] ${subject} -> ${to}`)}
  else console.warn(`[mail not configured] ${subject} -> ${to}`);
  return false;
}
