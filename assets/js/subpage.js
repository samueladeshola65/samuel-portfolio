/* Service pages: shared behaviour (menu, smooth scroll, reveals, data grids, demos). */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)document.body.classList.add('rm');
const ARROW='<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- menu data ---------- */
const PAGES=[
 ['AI Automation and Agents','ai-automation.html'],
 ['AI Video Creation','ai-video.html'],
 ['Chatbot Development','chatbots.html'],
 ['Web Design and Development','web-design.html'],
 ['Marketing and SEM','marketing.html'],
 ['Tech Instructor','training.html']
];
$('#ddServices').innerHTML=PAGES.map(p=>`<a href="${p[1]}">${esc(p[0])}</a>`).join('');
const OV=[['Home','index.html'],['About','index.html#about'],['Services','index.html#services'],['Work','index.html#work'],['Programmes','index.html#programmes'],['Building for Africa','africa.html'],['Contact','#contact']];
$('#ovList').innerHTML=OV.map((o,i)=>`<li data-k="${o[0]}"><span class="oi">0${i+1}</span><a href="${o[1]}">${o[0]}</a>${o[0]==='Services'?'<span class="plus">+</span>':''}</li>`).join('');
function setSub(k){$('#ovSub').innerHTML=k==='Services'?`<h5>Services · ${PAGES.length}</h5>`+PAGES.map(x=>`<a href="${x[1]}">${esc(x[0])}</a>`).join(''):'';}
setSub('Services');

/* ---------- libs ---------- */
gsap.registerPlugin(ScrollTrigger);
let lenis=null;
if(!reduce&&window.Lenis){
  lenis=new Lenis({lerp:.085,smoothWheel:true,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
const scrollTo=(t)=>{if(lenis)lenis.scrollTo(t,{duration:1.5,easing:x=>1-Math.pow(1-x,4)});else{const el=typeof t==='string'?$(t):t;el&&el.scrollIntoView({behavior:reduce?'auto':'smooth'});}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h.length<2)return;const t=$(h);if(!t)return;e.preventDefault();if($('#ov').getAttribute('aria-hidden')==='false')closeMenu();scrollTo(t);});

/* ---------- overlay menu ---------- */
const ov=$('#ov'),mb=$('#menuBtn');
function openMenu(){ov.setAttribute('aria-hidden','false');mb.setAttribute('aria-expanded','true');$('.lbl',mb).textContent='Close';lenis&&lenis.stop();ov.style.visibility='visible';
  gsap.fromTo(ov,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:.9,ease:'expo.inOut'});
  gsap.fromTo('#ovList li a',{yPercent:110},{yPercent:0,duration:1.1,ease:'expo.out',stagger:.06,delay:.35});
  gsap.fromTo('#ovSub, .ov-foot',{opacity:0,y:20},{opacity:1,y:0,duration:.8,delay:.7,ease:'expo.out'});}
function closeMenu(){ov.setAttribute('aria-hidden','true');mb.setAttribute('aria-expanded','false');$('.lbl',mb).textContent='Menu';lenis&&lenis.start();
  gsap.to(ov,{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'expo.inOut',onComplete:()=>{ov.style.visibility='hidden'}});}
mb.addEventListener('click',()=>ov.getAttribute('aria-hidden')==='true'?openMenu():closeMenu());
$$('#ovList li').forEach(li=>li.addEventListener('mouseenter',()=>{$$('#ovList li').forEach(x=>x.classList.remove('act'));li.classList.add('act');setSub(li.dataset.k);}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.getAttribute('aria-hidden')==='false')closeMenu();});

/* ---------- image fallback chain ---------- */
document.addEventListener('error',e=>{const el=e.target;if(el.tagName!=='IMG'||!el.dataset.srcs)return;const l=JSON.parse(el.dataset.srcs);const i=l.indexOf(el.getAttribute('src'));if(i>-1&&i<l.length-1)el.src=l[i+1];else el.remove();},true);
const shot=u=>'https://s0.wp.com/mshots/v1/'+encodeURIComponent(u)+'?w=1200&h=830';
const mock='<div class="mock"><div class="dots"><i></i><i></i><i></i></div><div class="hero"><span><i></i><i></i><i></i></span><b></b></div><div class="row"><i></i><i></i><i></i></div></div>';

/* ---------- data grids ---------- */
const D=window.SITE_DATA||{};
$$('[data-list]').forEach(box=>{
  const items=D[box.dataset.list]||[];const yes=box.dataset.you;
  const srcs=it=>[it.img,it.url?shot(it.url):''].filter(Boolean);
  box.innerHTML=items.map(it=>{
    const s=srcs(it);
    const inner=`<div class="shot"><div class="art"></div>${mock}${s.length?`<img alt="" loading="lazy" data-srcs='${JSON.stringify(s)}' src="${s[0]}">`:''}${box.dataset.type?`<span class="ty">${esc(box.dataset.type)}</span>`:''}</div><div class="meta"><div><b>${esc(it.name)}</b><span>${esc(it.tag||'')}</span></div>${it.url?`<i class="go">${ARROW}</i>`:''}</div>`;
    return it.url?`<a class="wcard rv" href="${esc(it.url)}" target="_blank" rel="noopener">${inner}</a>`:`<div class="wcard nolink rv">${inner}</div>`;
  }).join('')+(yes?`<a class="wcard you rv" href="#contact"><div class="shot"><b>${esc(yes).replace('?','<em>?</em>')}</b></div><div class="meta"><div><b>Let's talk</b><span>Start your project</span></div><i class="go">${ARROW}</i></div></a>`:'');
});

/* ---------- hero entrance ---------- */
document.body.classList.remove('is-loading');
const tl=gsap.timeline({defaults:{ease:'expo.out'}});
tl.from('#hdr',{y:-50,opacity:0,duration:1.1},0)
  .from('.crumb',{y:20,opacity:0,duration:1},.1)
  .from('.h1.sub .ln>span',{yPercent:118,duration:1.5,stagger:.13},.15)
  .from('.sub-copy .lead,.sub-copy .cta-row,.sub-chips',{y:30,opacity:0,duration:1.2,stagger:.1},.5)
  .from('.sub-vis',{y:60,opacity:0,scale:.96,duration:1.6},.3);
if(!reduce)gsap.to('.sub-vis',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.sub-hero',start:'top top',end:'bottom top',scrub:true}});

/* ---------- reveals ---------- */
if(!reduce){
  $$('.rv').forEach(el=>{if(!el.style.opacity)el.style.opacity=0;});
  ScrollTrigger.batch('.rv',{start:'top 92%',once:true,onEnter:b=>gsap.fromTo(b,{y:40,opacity:0},{y:0,opacity:1,duration:1.2,ease:'expo.out',stagger:.1,overwrite:true})});
  $$('.fc,.step,.case,.tcard,.co,.at,.pg,.cta-band,.fl').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
}else{$$('.rv').forEach(el=>{el.style.opacity=1;el.style.transform='none'});}
$$('[data-count]').forEach(el=>{const to=+el.dataset.count;if(reduce){el.textContent=to.toLocaleString();return;}
  ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>{const o={v:0};gsap.to(o,{v:to,duration:2,ease:'power3.out',onUpdate:()=>{el.textContent=Math.round(o.v).toLocaleString()}});}});});

/* ---------- demos ---------- */
(function chat(){
  const box=$('#chatBody');if(!box)return;const msgs=$$('.msg',box);if(reduce)return;
  function run(){gsap.set(msgs,{opacity:0,y:14});const t=gsap.timeline({onComplete:()=>gsap.delayedCall(4,run)});
    msgs.forEach((m,i)=>t.to(m,{opacity:1,y:0,duration:.7,ease:'expo.out'},i*1.5+.6));}
  ScrollTrigger.create({trigger:box,start:'top 90%',once:true,onEnter:run});
  gsap.set(msgs,{opacity:0,y:14});
})();
(function flow(){
  const nodes=$$('.fnode');if(nodes.length<2||reduce){nodes[1]&&nodes[1].classList.add('hot');return;}
  let i=0;setInterval(()=>{nodes.forEach(n=>n.classList.remove('hot'));nodes[i%nodes.length].classList.add('hot');i++;},1300);
})();

/* ---------- header, clock, top ---------- */
(function(){const h=$('#hdr');let last=0;const upd=y=>{if(y>last&&y>400)h.classList.add('hide');else h.classList.remove('hide');last=y;};
  if(lenis)lenis.on('scroll',e=>upd(e.scroll));else addEventListener('scroll',()=>upd(scrollY),{passive:true});})();
(function(){const c=$('#clock');if(!c)return;const f=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'Africa/Lagos'});
  function tick(){const p=f.formatToParts(new Date()).reduce((a,x)=>(a[x.type]=x.value,a),{});c.innerHTML=`${p.hour}:${p.minute}:<i>${p.second}</i>`;const open=+p.hour>=8&&+p.hour<21;$('#statusTxt').textContent=open?'Online · I reply within a day':'Away · I reply by 9am';$('#statusDot').style.background=open?'#34d399':'#94a3b8';$('#statusDot').style.boxShadow=open?'0 0 10px #34d399':'none';}
  tick();setInterval(tick,1000);})();
$('#toTop').addEventListener('click',()=>scrollTo(0));
if(!reduce)gsap.from('.giant',{yPercent:30,opacity:0,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:'.giant',start:'top 100%',once:true}});
window.addEventListener('load',()=>setTimeout(()=>ScrollTrigger.refresh(),400));
})();
