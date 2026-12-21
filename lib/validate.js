export const PLANS=['Starter','Complete','Custom','Not sure yet'];
export const SLOTS=['Morning (9am – 12pm)','Afternoon (12pm – 5pm)','Evening (5pm – 8pm)'];
const str=(v,max)=>typeof v==='string'?v.trim().replace(/\s+/g,' ').slice(0,max):'';
export function validate(body){
  const b=body&&typeof body==='object'?body:{};
  if(str(b.website,200))return {spam:true};
  const d={name:str(b.name,80),email:str(b.email,120).toLowerCase(),business:str(b.business,100),plan:str(b.plan,20),date:str(b.date,10),time:str(b.time,40),timezone:str(b.timezone,60),currency:str(b.currency,3).toUpperCase(),price:str(b.price,60),message:typeof b.message==='string'?b.message.trim().slice(0,1000):''};
  const err={};
  if(d.name.length<2)err.name='Please enter your name.';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email))err.email='Please enter a valid email address.';
  if(!PLANS.includes(d.plan))d.plan='Not sure yet';
  const t=Date.parse(d.date+'T00:00:00Z');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(d.date)||Number.isNaN(t))err.date='Please pick a date.';
  else if(t<Date.now()-2*864e5||t>Date.now()+366*864e5)err.date='Please pick a date within the next year.';
  if(!SLOTS.includes(d.time))d.time=SLOTS[0];
  return Object.keys(err).length?{err}:{data:d};
}
