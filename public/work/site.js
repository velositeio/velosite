{
const d=document.documentElement,$$=s=>[...document.querySelectorAll(s)],G=window.gsap,ST=window.ScrollTrigger,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,A=!!G&&!!ST&&!RM;
if(location.hash==='#embed')d.classList.add('embed');
const bar=document.querySelector('.bar'),bg=document.querySelector('.burger');
if(bg)bg.addEventListener('click',()=>{const o=bar.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('.links a').forEach(a=>a.addEventListener('click',()=>bar.classList.remove('open')));
$$('form.form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const m=f.querySelector('.done');m.classList.add('on');f.reset();if(A)G.from(m,{y:10,opacity:0,duration:.4})}));
$$('[data-count]').forEach(el=>el.textContent=el.dataset.pre+Number(el.dataset.count).toLocaleString('en-US'));
if(!A){d.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(el=>io.observe(el))}
else{
G.registerPlugin(ST);
if(window.Lenis){const l=new Lenis({lerp:.1});l.on('scroll',ST.update);G.ticker.add(t=>l.raf(t*1000));G.ticker.lagSmoothing(0);document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();l.scrollTo(t,{offset:-68})}})}
const h=document.querySelector('.hero h1');h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map(w=>`<span class="hw" aria-hidden="true"><span>${w}</span></span>`).join(' ');
G.timeline({defaults:{ease:'power3.out'}})
.from('.bar',{yPercent:-100,duration:.7})
.from('.hero h1 .hw>span',{yPercent:110,duration:.9,stagger:.05,ease:'power4.out'},'-=.3')
.from('.hero p,.hero .act',{y:24,opacity:0,duration:.7,stagger:.1},'-=.5')
.from('.art',{scale:.85,rotation:-4,opacity:0,duration:1.1},'-=.9')
.from('.chip',{y:30,opacity:0,duration:.6},'-=.4');
G.to('.chip',{y:-8,duration:2,ease:'sine.inOut',yoyo:true,repeat:-1,delay:2.4});
const hs={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
G.to('.art',{yPercent:-8,ease:'none',scrollTrigger:hs});
$$('.art[data-spin]').forEach(a=>G.to(a,{'--rot':'150deg',ease:'none',scrollTrigger:hs}));
$$('.art[data-slide]').forEach(a=>G.to(a,{backgroundPosition:'260px 0px',ease:'none',scrollTrigger:hs}));
if($$('[data-bars] i').length)G.from('[data-bars] i',{scaleY:0,transformOrigin:'50% 100%',duration:.8,stagger:.08,delay:.9,ease:'back.out(1.6)'});
$$('[data-count]').forEach(el=>{const o={v:0};G.to(o,{v:+el.dataset.count,duration:1.8,delay:1,ease:'power2.out',onUpdate:()=>el.textContent=el.dataset.pre+Math.round(o.v).toLocaleString('en-US')})});
$$('.sec h2,.sec .lede').forEach(el=>G.from(el,{y:40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
$$('.cards').forEach(c=>G.from(c.children,{y:70,opacity:0,rotationX:-12,transformPerspective:800,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 85%'}}));
$$('.list').forEach(l=>G.from(l.children,{x:-30,opacity:0,duration:.6,stagger:.08,scrollTrigger:{trigger:l,start:'top 85%'}}));
$$('.form').forEach(f=>G.from(f,{y:60,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:f,start:'top 88%'}}));
const tk=document.querySelector('.tick>div');
if(tk){tk.style.animation='none';const tw=G.to(tk,{xPercent:-50,ease:'none',duration:24,repeat:-1});tw.totalTime(tw.duration()*50);ST.create({start:0,end:'max',onUpdate:s=>{const dr=s.direction,v=Math.min(4,Math.abs(s.getVelocity())/400);G.to(tw,{timeScale:dr*(1+v),duration:.25,overwrite:true,onComplete:()=>G.to(tw,{timeScale:dr,duration:1})})}})}
}
}
