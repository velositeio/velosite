import {createClient} from '@supabase/supabase-js';
import {promises as fs} from 'node:fs';
import path from 'node:path';
import {cfg} from './config.js';
let sb;
const client=()=>sb??=(cfg.supabase.url&&cfg.supabase.key?createClient(cfg.supabase.url,cfg.supabase.key,{auth:{persistSession:false}}):null);
const file=path.join(process.cwd(),'data','bookings.json');
const readAll=async()=>{try{return JSON.parse(await fs.readFile(file,'utf8'))}catch{return []}};
const writeAll=async rows=>{await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,JSON.stringify(rows,null,2))};
export async function insertBooking(row){
  const c=client();
  if(c){const {error}=await c.from('bookings').insert(row);if(error)throw error;return}
  if(!cfg.dev)throw new Error('Database is not configured');
  const rows=await readAll();rows.push({...row,created_at:new Date().toISOString(),status:'new',email_sent:false});await writeAll(rows);
}
export async function updateBooking(ref,patch){
  const c=client();
  if(c){const {error}=await c.from('bookings').update(patch).eq('ref',ref);if(error)console.error(error);return}
  if(!cfg.dev)return;
  const rows=await readAll(),r=rows.find(x=>x.ref===ref);if(r){Object.assign(r,patch);await writeAll(rows)}
}
