try{process.loadEnvFile()}catch{}
const {cfg}=await import('../lib/config.js');
const {default:nodemailer}=await import('nodemailer');
const {createClient}=await import('@supabase/supabase-js');
const ok=m=>console.log('  OK   '+m),bad=(m,fix)=>{console.log('  FAIL '+m);if(fix)console.log('       Fix: '+fix)},note=m=>console.log('       '+m);
const gmailFix=e=>e.code==='EAUTH'||e.responseCode===535?'Gmail rejected the login. Turn on 2-Step Verification for velositeio@gmail.com, create a new app password at https://myaccount.google.com/apppasswords and paste it into SMTP_PASS.':/ETIMEDOUT|ECONNECTION|ESOCKET|ECONNREFUSED/.test(e.code||'')?'Your network is blocking Gmail on port 465. Set SMTP_PORT=587 in .env, or try another network such as a phone hotspot.':'';
console.log('\nVelosite setup check\n\n1. Database (Supabase)');
if(!cfg.supabase.url||!cfg.supabase.key)bad('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is empty in .env');
else{try{const c=createClient(cfg.supabase.url,cfg.supabase.key,{auth:{persistSession:false}});const {data,error}=await c.from('bookings').select('ref,email,email_sent,created_at').order('created_at',{ascending:false}).limit(3);if(error)bad(error.message,'Check SUPABASE_URL and the secret key, and that supabase/schema.sql was run.');else{ok(`Connected. Latest ${data.length} booking(s):`);data.forEach(r=>note(`${r.ref}  ${r.email}  email sent: ${r.email_sent?'yes':'no'}`))}}catch(e){bad(e.message)}}
console.log('\n2. Email (Gmail)');
if(!cfg.smtp.user||!cfg.smtp.pass)bad('SMTP_USER or SMTP_PASS is empty in .env');
else{const t=nodemailer.createTransport({host:cfg.smtp.host,port:cfg.smtp.port,secure:cfg.smtp.port===465,auth:{user:cfg.smtp.user,pass:cfg.smtp.pass}});try{await t.verify();ok(`Signed in to Gmail as ${cfg.smtp.user}`);await t.sendMail({from:`"Velosite" <${cfg.smtp.user}>`,to:cfg.owner.email,subject:'Velosite test email',text:'If you can read this, booking emails work.'});ok(`Test email sent to ${cfg.owner.email}. Check Inbox and Spam.`)}catch(e){bad(`${e.code||''} ${e.message}`.trim(),gmailFix(e))}}
console.log('');
