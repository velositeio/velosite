const e=process.env,t=v=>(v||'').trim().replace(/^["']+|["']+$/g,'').trim(),pick=(...k)=>t(k.map(x=>e[x]).find(v=>t(v)));
const phone=t(e.OWNER_PHONE)||'+91 86102 09049';
const sbUrl=(u=>{const m=u.match(/supabase\.com\/dashboard\/project\/([a-z0-9]{20})/);return m?`https://${m[1]}.supabase.co`:u.replace(/\/rest\/v1\/?$/,'').replace(/\/$/,'')})(pick('SUPABASE_URL','NEXT_PUBLIC_SUPABASE_URL'));
export const cfg={
  site:t(e.SITE_URL)||'https://velosite.io',
  owner:{email:t(e.OWNER_EMAIL)||'velositeio@gmail.com',phone,wa:phone.replace(/\D/g,'')},
  smtp:{host:t(e.SMTP_HOST)||'smtp.gmail.com',port:Number(t(e.SMTP_PORT)||465),user:t(e.SMTP_USER),pass:pick('SMTP_PASS','SMTP_PASSWORD').replace(/\s/g,'')},
  supabase:{url:sbUrl,key:pick('SUPABASE_SERVICE_ROLE_KEY','SUPABASE_SECRET_KEY','SUPABASE_SERVICE_KEY','SUPABASE_KEY').replace(/\s/g,'')},
  dev:!e.VERCEL&&e.NODE_ENV!=='production'
};
