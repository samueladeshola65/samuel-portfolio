/* Samuel Olawusi portfolio. GSAP + ScrollTrigger + Lenis, modelled on the Aurem template. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2c.7 5.6 4.4 9.3 10 10-5.6.7-9.3 4.4-10 10-.7-5.6-4.4-9.3-10-10 5.6-.7 9.3-4.4 10-10z" fill="currentColor"/></svg>';
const ARROW='<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ================= DATA ================= */
const SERVICES=[
 {t:'AI Engineering',page:'ai-automation.html',chips:['Agents','LLM apps','Integration'],d:'Custom AI features and agents wired into your product, your data and your daily operations. Built on OpenAI and LangChain, designed around real workflows.',time:'3 to 8 weeks',tags:['AI agents','OpenAI','LangChain','Prompt design','AI in web products']},
 {t:'AI Video Creation',page:'ai-video.html',chips:['Case studies','Ads','Social'],d:'Short, sharp videos made with AI: case studies, product stories, explainers and social content, planned shot by shot and ready for every platform.',time:'1 to 2 weeks',tags:['Case study videos','Product videos','Social packs','Voiceover','Captions']},
 {t:'Chatbot Development',page:'chatbots.html',chips:['Website','WhatsApp','Support'],d:'Chatbots that answer customers, qualify leads and book work around the clock, trained on your own business knowledge with a clean handoff to a human.',time:'2 to 4 weeks',tags:['Website bots','WhatsApp bots','Lead capture','Knowledge base','Analytics']},
 {t:'Workflows & Automation',page:'ai-automation.html',chips:['Forms','Sheets','Email'],d:'Repetitive work turned into reliable systems. Registration pipelines, attendance and reporting, email follow ups and payments, all talking to each other without you.',time:'1 to 3 weeks',tags:['Screening pipelines','Attendance and reports','Email automation','Dashboards','Custom scripts']},
 {t:'Web Design & Dev',page:'web-design.html',chips:['UX / UI','WordPress','Shopify'],d:'Fast, accessible, conversion focused websites on WordPress, Shopify or custom code, designed pixel by pixel and engineered to scale.',time:'2 to 6 weeks',tags:['UX research','UI design','WordPress','Shopify','Tailwind and JS','Performance and SEO']},
 {t:'Marketing & SEM',page:'marketing.html',chips:['Google Ads','Meta Ads','Funnels'],d:'Digital marketing and search engine marketing tied to revenue. Tracking is in place from day one so every campaign can be measured and improved.',time:'Ongoing',tags:['Google Ads','Meta Ads','Conversion tracking','Landing pages','Email automation']},
 {t:'Tech Instructor',page:'training.html',chips:['Curriculum','Cohorts','Mentoring'],d:'Practical skills people use to earn. More than 100 learners have trained with me in classrooms, camps and online, from web design with AI to digital marketing.',time:'Cohort based',tags:['Web design with AI','NYSC camp training','Fadallah cohorts','Curriculum design','1 on 1 mentoring']}
];
const PROCESS=[
 {t:'Discover',d:'Calls, research and honest questions until the real problem and the real audience are clear.',dur:'1 to 3 days',tags:'Calls · Research',ic:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'},
 {t:'Define',d:'Scope, plan and success metrics agreed in writing, a sharp brief everyone signs off on.',dur:'2 to 4 days',tags:'Scope · Plan',ic:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'},
 {t:'Design',d:'Brand, interface and flows shaped with you, prototypes you can click, feel and test.',dur:'1 to 2 weeks',tags:'Brand · Interface',ic:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 7 3 3"/>'},
 {t:'Build',d:'Clean, performant builds with AI and automation wired in, tested on real data and real devices.',dur:'1 to 4 weeks',tags:'Code · AI · Automation',ic:'<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>'},
 {t:'Launch and grow',d:'Go live with tracking, train your team, then keep improving from what the numbers say.',dur:'Ongoing',tags:'Launch · Track',ic:'<path d="M5 19c1-6 4-10 14-14-1 10-5 13-11 14z"/><path d="M9 15l-3 3M15 9a1.5 1.5 0 1 0 0 .01"/>'}
];
const shot=u=>'https://s0.wp.com/mshots/v1/'+encodeURIComponent(u)+'?w=1400&h=900';
const WORK=[
 {c:'GloxadX',t:'An agency that looks like <em>its future.</em>',tags:['Agency','WordPress','AI'],yr:'2025',url:'https://gloxadx.com',m:[['90+','Clients served'],['5','Sectors covered']]},
 {c:'Gloxad Academy',t:'Funnels that screen <em>thousands.</em>',tags:['EdTech','Funnels','Forms'],yr:'2026',url:'https://gloxadacademy.com.ng',m:[['1,350','Applicants screened'],['70','Admitted']]},
 {c:'Chrisam Gardens',t:'Fences found by <em>the right</em> customers.',tags:['Landing page','Google Ads','UK'],yr:'2026',url:'https://chrisamgardens.co.uk',m:[['Live','Conversion tracking'],['Fixed','Google policy appeal']]},
 {c:'Marvin Strode Books',t:'A memoir that <em>finds</em> its readers.',tags:['WordPress','Lead capture','Author'],yr:'2026',url:'https://marvinstrodebooks.com',m:[['Auto','Chapter One PDF on signup'],['Book Buzz','Media client work']]}
];
const MORE=[
 {t:'OPL Scholars',s:'Research site',url:'https://oplscholars.com'},
 {t:'Propertiesology',s:'Real estate',url:'https://propertiesology.com'},
 {t:'Toronto Move',s:'Logistics',url:'https://toronto-move.com'},
 {t:'Clearview Legal',s:'Legal services',url:'https://clearview.legal'},
 {t:'MMA Avocats',s:'Law firm, Montreal',url:'https://mmavocatsmtl.com'},
 {t:'Bellami Hair',s:'Shopify store',url:'https://bellamihair.com'},
 {t:'Moisturex',s:'Restoration, GTA',url:'https://moisturex.ca'},
 {t:'King of Kings School',s:'School portal and AI'}
];
const LOGOS=[
 ['GloxadX','l1','<path d="M12 3 21 8v8l-9 5-9-5V8z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m8 9 8 6M16 9l-8 6" stroke="currentColor" stroke-width="1.6"/>'],
 ['Gloxad Academy','l2','<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="1.6"/>'],
 ['PTstores','l3','<path d="M4 8h16l-1.5 11h-13zM8 8a4 4 0 0 1 8 0" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
 ['Chrisam Gardens','l2','<path d="M12 21V9M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zM12 14c4 0 6-2 6-6-4 0-6 2-6 6z" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
 ['OPL Scholars','l1','<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 2.500 9 2.500 12 0v-4.500" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
 ['Book Buzz','l3','<path d="M4 5h7a2 2 0 0 1 1 .5A2 2 0 0 1 13 5h7v14h-7a2 2 0 0 0-1 .5 2 2 0 0 0-1-.5H4z M12 5.500v14" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
 ['Fadallah','l1','<path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-4 3-6 6-10z" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
 ['Marvin Strode','l2','<path d="M5 19 12 5l7 14M8.500 14h7" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
 ['H Chicken','l3','<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="1.6" opacity=".5"/>'],
 ['Propertiesology','l1','<path d="M3 11 12 4l9 7v9H3zM9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
 ['Toronto Move','l2','<path d="M3 8h11v9H3zM14 11h4l3 3v3h-7zM7 19.500a1.500 1.500 0 1 0 .01 0M17 19.500a1.500 1.500 0 1 0 .01 0" fill="none" stroke="currentColor" stroke-width="1.6"/>']
];
const PROG=[
 {no:'01',n:'Chief Operating Officer',sub:'Gloxad',role:'Operations and partnerships',img:['assets/img/samuel-hero.webp'],cut:true,
  bio:'I run operations, programmes and partnerships across Gloxad and Gloxad Academy, from curriculum design to delivery on the ground.',
  list:['Ibadan and Abuja training centres launching 1 January 2027','Partnership work with the Fadallah Foundation in Taraba State','Registered NYSC SAED facilitator for ICT','University partnership proposals with LAUTECH and UNN'],fact:['Role','Chief Operating Officer']},
 {no:'02',n:'Fadallah Bootcamp',sub:'2025 edition',role:'Lead facilitator',big:'2025',img:['assets/img/fadallah-2025.jpg','assets/img/fadallah-2025.jpeg','assets/img/fadallah-2025.webp'],
  bio:'The 2025 Fadallah Youth Tech Bootcamp, a hands on programme that put practical digital skills in front of young people.',
  list:['92 participants: 74 male and 18 female','Digital marketing, web design and product design tracks','49 participants marked as selected','Laptops awarded to the top performers'],fact:['Outcome','92 trained, 49 selected']},
 {no:'03',n:'Fadallah × Gloxad',sub:'2026 edition',role:'Programme lead and systems builder',big:'2026',img:['assets/img/fadallah-2026.jpg','assets/img/fadallah-2026.jpeg','assets/img/fadallah-2026.webp'],
  bio:'The 2026 Digital Empowerment cohort, run in Ibadan with a full screening pipeline, a daily attendance system and a graded practical project.',
  list:['About 1,350 applicants screened by aptitude test, essay and ID check','70 admitted, balanced for gender and religion','Morning theory and afternoon Shopify practicals','Grading: written test 40%, attendance 20%, practical 40%'],fact:['Dates','12 to 16 October 2026']},
 {no:'04',n:'NYSC Camp, Iseyin',sub:'November 2026',role:'Web design and AI facilitator',big:'NYSC',img:['assets/img/nysc-camp.jpg','https://gloxadacademy.com.ng/wp-content/uploads/2026/11/gloxad-nysc-camp-1.jpg'],
  bio:'Taught corps members at camp and built my own website live as the teaching example while they built theirs.',
  list:['About two weeks of in camp training','Extended online by two weeks to finish remaining topics','Post camp AI Career and Income Accelerator from 15 January 2027','Online and onsite pathways, onsite at Akobo, Ibadan'],fact:['When','November 2026']},
 {no:'05',n:'Learn&Earn Circle',sub:'Community',role:'Founder',big:'LEC',img:['assets/img/lec.jpg'],
  bio:'A community for people learning tech skills and turning them into income, starting from zero.',
  list:['Teaches skills monetisation as well as the skills themselves','Subgroups for Starters, Builders and Earners','WhatsApp first, Telegram to follow'],fact:['Role','Founder']},
 {no:'06',n:'Web Design with AI',sub:'Phone only class',role:'Instructor',big:'AI',img:['assets/img/class.jpg'],
  bio:'A mobile first class that shows you do not need a laptop to start building websites.',
  list:['Taught entirely from a phone','Multi page handouts in the Gloxad layout','Built around real client style projects'],fact:['Format','Mobile first']}
];
const JOURNEY=[
 {cat:'Freelance',t:'Started freelancing on Fiverr and Upwork',d:'Websites, Shopify stores and ads for clients in the US, UK and Canada.',date:'2022'},
 {cat:'Founder',t:'Founded GloxadX, an AI and software agency',d:'Now serving 90+ clients across five sectors.',date:'2025'},
 {cat:'Training',t:'Lead facilitator, Fadallah Youth Tech Bootcamp',d:'92 participants trained, 49 selected, laptops awarded.',date:'2025'},
 {cat:'Leadership',t:'Chief Operating Officer at Gloxad',d:'Operations, programmes and partnerships for Gloxad Academy.',date:'2026'},
 {cat:'Training',t:'Fadallah × Gloxad Digital Empowerment',d:'Programme lead for the 2026 cohort in Ibadan, 12 to 16 October.',date:'2026'},
 {cat:'Training',t:'Web design and AI facilitator, NYSC camp, Iseyin',d:'Trained corps members, then extended online for two weeks.',date:'2026'}
];

/* ================= RENDER ================= */
const sub={
 Services:SERVICES.map(s=>[s.t,s.page]),
 Work:WORK.map(w=>[w.c,'#work']),
 Programmes:PROG.map(p=>[p.n,'#programmes'])
};
$('#ddServices').innerHTML=SERVICES.map(s=>`<a href="${s.page}">${esc(s.t)}</a>`).join('');
const OV=[['Home','#home'],['About','#about'],['Skills','#skills'],['Services','#services'],['Work','#work'],['Programmes','#programmes'],['Building for Africa','africa.html'],['Contact','#contact']];
$('#ovList').innerHTML=OV.map((o,i)=>`<li data-k="${o[0]}"><span class="oi">0${i+1}</span><a href="${o[1]}">${o[0]}</a>${sub[o[0]]?'<span class="plus">+</span>':''}</li>`).join('');
function setSub(k){const l=sub[k];$('#ovSub').innerHTML=l?`<h5>${k} · ${l.length}</h5>`+l.map(x=>`<a href="${x[1]}" ${x[1][0]==='#'?'data-close':''}>${esc(x[0])}</a>`).join(''):'';}
setSub('Services');

$('#acc').innerHTML=SERVICES.map((s,i)=>`
 <li data-i="${i}"><button class="row" aria-expanded="false"><span class="n">0${i+1}</span><span class="t">${esc(s.t)}</span><span class="chips">${s.chips.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</span><span class="pbtn"></span></button>
  <div class="body"><div><div class="inner"><span></span><div><p>${esc(s.d)}</p><div class="tl"><small>Timeline</small><b>${esc(s.time)}</b></div><a class="link big" href="${s.page}">See the work <svg viewBox="0 0 16 16" width="14"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div><div class="tags">${s.tags.map(t=>`<span class="chip star">${esc(t)}</span>`).join('')}</div></div></div></div></li>`).join('');

$('#procTrack').innerHTML=PROCESS.map((p,i)=>`
 <article class="pcard"><span class="big">0${i+1}</span><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p.ic}</svg></div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="ft"><span class="dur">${esc(p.dur)}</span><span>${esc(p.tags)}</span></div></article>`).join('');

function imgTag(srcs,cls){const l=Array.isArray(srcs)?srcs:[srcs];return `<img class="${cls||''}" alt="" loading="lazy" data-srcs='${JSON.stringify(l)}' src="${l[0]}">`;}
document.addEventListener('error',e=>{const el=e.target;if(el.tagName!=='IMG'||!el.dataset.srcs)return;const l=JSON.parse(el.dataset.srcs);const i=l.indexOf(el.getAttribute('src'));if(i>-1&&i<l.length-1)el.src=l[i+1];else el.remove();},true);

$('#stackCards').innerHTML=WORK.map((w,i)=>`
 <article class="scard" style="--i:${i}"><div class="shot"><div class="art"></div><div class="mock"><div class="dots"><i></i><i></i><i></i></div><div class="hero"><span><i></i><i></i><i></i></span><b></b></div><div class="row"><i></i><i></i><i></i></div></div>${imgTag(shot(w.url))}</div><div class="dim"></div>
  <a class="cover" href="${w.url}" target="_blank" rel="noopener" aria-label="Open ${esc(w.c)}"></a>
  <div class="top"><span class="idx"><b>0${i+1}</b> / 0${WORK.length}</span><div class="tags">${w.tags.map(t=>`<span>${esc(t)}</span>`).join('')}<span class="yr">${w.yr}</span></div></div>
  <div class="info"><div><div class="client">${esc(w.c)}</div><h3>${w.t}</h3></div><div class="mets">${w.m.map(m=>`<div class="met"><b>${esc(m[0])}</b><small>${esc(m[1])}</small></div>`).join('')}</div></div></article>`).join('');

$('#reel').innerHTML=MORE.map(p=>{const inner=`<div class="shot"><div class="art"></div>${p.url?imgTag(shot(p.url)):''}</div><div class="meta"><b>${esc(p.t)}</b><span>${esc(p.s)}</span></div>`;
  return p.url?`<a class="rcard" href="${p.url}" target="_blank" rel="noopener" draggable="false">${inner}</a>`:`<div class="rcard">${inner}</div>`;}).join('');

$('#logos').innerHTML=LOGOS.map(l=>`<div><svg viewBox="0 0 24 24">${l[2]}</svg><span class="nm ${l[1]}">${esc(l[0])}</span></div>`).join('')+`<div class="next"><span class="pl">+</span><b>Your brand <em>next?</em></b></div>`;

$('#fan').innerHTML=PROG.map((p,i)=>`
 <article class="fcard" data-i="${i}" tabindex="0" role="button" aria-label="${esc(p.n)}"><div class="art"></div>${p.big?`<div class="bigtxt">${esc(p.big)}</div>`:''}${imgTag(p.img,p.cut?'cut':'')}<span class="no">${p.no}</span><span class="pl">+</span><div class="cap"><b>${esc(p.n)}</b><span>${esc(p.role)}</span></div></article>`).join('')
 +`<article class="fcard you" tabindex="0" role="link" aria-label="Start a project" data-you><div class="art"></div><div class="bigtxt">You<em>?</em></div><span class="no">07</span><div class="cap"><b>Your project</b><span>Let's talk</span></div></article>`;

const cats=['All',...new Set(JOURNEY.map(j=>j.cat))];
$('#filters').innerHTML=cats.map((c,i)=>`<button data-c="${c}" class="${i?'':'on'}">${c}<sup>${c==='All'?JOURNEY.length:JOURNEY.filter(j=>j.cat===c).length}</sup></button>`).join('');
$('#jlist').innerHTML=JOURNEY.map((j,i)=>`<li class="jitem" data-cat="${j.cat}"><span class="n"></span><div><small>${esc(j.cat)}</small><h4>${esc(j.t)}</h4><p>${esc(j.d)} · ${j.date}</p></div><i class="arr">${ARROW}</i></li>`).join('');

/* ================= SETUP ================= */
gsap.registerPlugin(ScrollTrigger);
let lenis=null;
if(!reduce&&window.Lenis){
  lenis=new Lenis({lerp:.085,smoothWheel:true,wheelMultiplier:.95});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollTo=(target,o={})=>{if(lenis)lenis.scrollTo(target,{duration:1.6,easing:t=>1-Math.pow(1-t,4),...o});else{const el=typeof target==='string'?$(target):target;if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth'});}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h.length<2)return;const t=$(h);if(!t)return;e.preventDefault();if($('#ov').classList.contains('open'))closeMenu();scrollTo(h==='#home'?0:t);});

/* number the journey list and nav state */
function renumber(){let n=0;$$('.jitem').forEach(el=>{if(!el.classList.contains('hid')){n++;$('.n',el).textContent=String(n).padStart(2,'0');}});}
renumber();

/* ================= MENU ================= */
const ov=$('#ov'),mb=$('#menuBtn');
let ovTl=null;
function openMenu(){ov.setAttribute('aria-hidden','false');mb.setAttribute('aria-expanded','true');$('.lbl',mb).textContent='Close';lenis&&lenis.stop();ov.style.visibility='visible';
  gsap.fromTo(ov,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:.9,ease:'expo.inOut'});
  gsap.fromTo('#ovList li a',{yPercent:110},{yPercent:0,duration:1.1,ease:'expo.out',stagger:.06,delay:.35});
  gsap.fromTo('#ovSub, .ov-foot',{opacity:0,y:20},{opacity:1,y:0,duration:.8,delay:.7,ease:'expo.out'});}
function closeMenu(){ov.setAttribute('aria-hidden','true');mb.setAttribute('aria-expanded','false');$('.lbl',mb).textContent='Menu';lenis&&lenis.start();
  gsap.to(ov,{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'expo.inOut',onComplete:()=>{ov.style.visibility='hidden'}});}
mb.addEventListener('click',()=>ov.getAttribute('aria-hidden')==='true'?openMenu():closeMenu());
$$('#ovList li').forEach(li=>li.addEventListener('mouseenter',()=>{$$('#ovList li').forEach(x=>x.classList.remove('act'));li.classList.add('act');setSub(li.dataset.k);}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#modal').classList.contains('open'))closeModal();else if(ov.getAttribute('aria-hidden')==='false')closeMenu();}});
$('#ovSub').addEventListener('click',e=>{if(e.target.closest('[data-close]')){const a=e.target.closest('a');closeMenu();scrollTo(a.getAttribute('href'));e.preventDefault();}});

/* ================= INTRO + HERO ================= */
const seen=sessionStorage.getItem('so-seen');
const inCount=$('#inCount');
function heroIn(){
  document.body.classList.remove('is-loading');
  const tl=gsap.timeline({defaults:{ease:'expo.out'}});
  tl.from('#hdr',{y:-50,opacity:0,duration:1.2},0)
    .from('[data-in].badge',{y:24,opacity:0,duration:1},.1)
    .from('#h1 .ln>span',{yPercent:118,duration:1.5,stagger:.13},.15)
    .to('.scribble path',{strokeDashoffset:0,duration:1.4,ease:'power2.inOut'},1.0)
    .from('.lead,.cta-row,.proof',{y:30,opacity:0,duration:1.2,stagger:.1},.55)
    .from('.arch-ring',{scale:.9,opacity:0,duration:1.8},.2)
    .from('#arch',{y:90,opacity:0,scale:.94,duration:1.7,transformOrigin:'50% 100%'},.25)
    .from('#badgeRot',{scale:0,rotate:-120,duration:1.4,ease:'back.out(1.7)'},.9)
    .from('#statCard',{x:60,opacity:0,duration:1.4},.7)
    .from('#trustCard',{x:60,opacity:0,duration:1.4},.85)
    .from('.outline-mq',{opacity:0,y:40,duration:1.4},1);
  const hv=$('.hero-vis');
  if(hv&&matchMedia('(pointer:fine)').matches&&!reduce){
    hv.addEventListener('pointermove',e=>{const r=hv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      gsap.to('#arch',{x:x*14,y:y*10,duration:1.2,ease:'power3.out',overwrite:'auto'});gsap.to('#statCard',{x:-x*18,y:-y*14,duration:1.4,ease:'power3.out',overwrite:'auto'});gsap.to('#trustCard',{x:-x*26,y:-y*18,duration:1.4,ease:'power3.out',overwrite:'auto'});gsap.to('#badgeRot',{x:x*30,y:y*22,duration:1.4,ease:'power3.out',overwrite:'auto'});});
  }
}
(function intro(){
  const total=reduce?0:(seen?.6:1.5);const o={v:0};
  gsap.to(o,{v:100,duration:total||.01,ease:'power2.inOut',onUpdate:()=>{inCount.textContent=Math.round(o.v)},onComplete:()=>{
    sessionStorage.setItem('so-seen','1');
    gsap.to('#intro',{yPercent:-100,duration:reduce?.01:1.1,ease:'expo.inOut',onComplete:()=>{$('#intro').remove();}});
    gsap.delayedCall(reduce?0:.5,heroIn);
  }});
  gsap.from('.in-word span, .in-word em',{yPercent:100,opacity:0,duration:1,stagger:.12,ease:'expo.out'});
})();

/* outline marquee */
(function(){const words=['AI Engineering','Chatbots','Automation','Web Design','Marketing','Training'];const star='<svg viewBox="0 0 24 24"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8FC4FF"/><stop offset="1" stop-color="#1F4FE6"/></linearGradient></defs><path d="M12 1c.9 7.3 3.700 10 11 11-7.300 1-10.100 3.700-11 11-.9-7.300-3.700-10-11-11 7.300-1 10.100-3.700 11-11z" fill="url(#sg)"/></svg>';
  const html=words.map(w=>`<span>${w}</span>${star}`).join('');const tr=$('#outlineTrack');tr.innerHTML=html+html;
  if(!reduce){gsap.to(tr,{xPercent:-50,duration:60,ease:'none',repeat:-1});}})();

/* ribbons */
$$('.rb-track').forEach(t=>{const items=t.dataset.rb.split('|');const star='<svg viewBox="0 0 24 24"><path d="M12 1c.9 7.3 3.7 10 11 11-7.3 1-10.1 3.7-11 11-.9-7.3-3.7-10-11-11 7.3-1 10.1-3.7 11-11z" fill="currentColor"/></svg>';
  const html=items.map(i=>`<span>${i}</span>${star}`).join('');t.innerHTML=html+html+html+html;t.style.color=t.classList.contains('rev')?'#6FB6FF':'#050a22';});

/* ================= SCROLL ANIMATION ================= */
const mm=gsap.matchMedia();

/* hero parallax */
mm.add('(min-width:1101px)',()=>{
  if(reduce)return;
  gsap.to('.hero-copy',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-vis',{yPercent:-10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.outline-mq',{opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'60% top',end:'bottom top',scrub:true}});
});

/* statement: words light up as you scroll */
(function(){
  const st=$('#statement');const words=[];
  (function walk(node){[...node.childNodes].forEach(n=>{
    if(n.nodeType===3){const frag=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(tok=>{if(!tok)return;if(/^\s+$/.test(tok)){frag.appendChild(document.createTextNode(tok));}else{const s=document.createElement('span');s.className='w';s.textContent=tok;frag.appendChild(s);words.push(s);}});n.replaceWith(frag);}
    else if(n.nodeType===1){if(n.classList.contains('inl-pill')||n.classList.contains('inl-star')){n.classList.add('w');words.push(n);}else walk(n);}
  });})(st);
  if(reduce){words.forEach(w=>w.style.opacity=1);return;}
  gsap.fromTo(words,{opacity:.2},{opacity:1,ease:'none',stagger:.12,scrollTrigger:{trigger:st,start:'top 82%',end:'bottom 48%',scrub:true}});
})();

/* generic reveals */
ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1.3,ease:'expo.out',stagger:.12})});
if(reduce)$$('.rv').forEach(el=>{el.style.opacity=1;el.style.transform='none'});
$$('.prin li,.stats3>div,.about-p').forEach((el,i)=>{if(reduce)return;gsap.from(el,{y:50,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});});
if(!reduce){gsap.from('#aboutVis .a-arch',{clipPath:'inset(30% 0 0 0)',y:60,opacity:0,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:'#aboutVis',start:'top 85%',once:true}});
  gsap.to('#aboutVis .a-arch>img',{yPercent:-5,ease:'none',scrollTrigger:{trigger:'#aboutVis',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.to('#orb',{y:-40,ease:'none',scrollTrigger:{trigger:'#aboutVis',start:'top bottom',end:'bottom top',scrub:true}});}

/* counters */
$$('[data-count]').forEach(el=>{const to=+el.dataset.count;if(reduce){el.textContent=to;return;}
  ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>{const o={v:0};gsap.to(o,{v:to,duration:to>50?2.2:1.6,ease:'power3.out',onUpdate:()=>{el.textContent=Math.round(o.v)}});}});});

/* ribbons slide in */
if(!reduce){gsap.from('.r-hot',{xPercent:-8,ease:'none',scrollTrigger:{trigger:'.ribbons',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.from('.r-glass',{xPercent:8,ease:'none',scrollTrigger:{trigger:'.ribbons',start:'top bottom',end:'bottom top',scrub:true}});}

/* services accordion */
(function(){
  const items=$$('#acc li');let t;
  items.forEach(li=>$('.row',li).addEventListener('click',()=>{
    const wasOpen=li.classList.contains('open');
    items.forEach(x=>{x.classList.remove('open');$('.row',x).setAttribute('aria-expanded','false');});
    if(!wasOpen){li.classList.add('open');$('.row',li).setAttribute('aria-expanded','true');}
    clearTimeout(t);t=setTimeout(()=>ScrollTrigger.refresh(),900);
  }));
  if(!reduce)gsap.from(items,{y:60,opacity:0,duration:1.2,ease:'expo.out',stagger:.09,scrollTrigger:{trigger:'#acc',start:'top 85%',once:true}});
})();

/* process: pinned horizontal scroll on desktop */
mm.add('(min-width:1101px)',()=>{
  const track=$('#procTrack'),vp=$('.proc-viewport'),cards=$$('.pcard');
  const dist=()=>Math.max(0,track.scrollWidth-vp.clientWidth);
  function update(p){const idx=Math.min(cards.length-1,Math.floor(p*cards.length*.999));cards.forEach((c,i)=>c.classList.toggle('act',i===idx));$('#procN').textContent='0'+(idx+1);$('#procFill').style.width=(p*100)+'%';}
  update(0);
  gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#procPin',start:'top top',end:()=>'+='+(dist()+innerHeight*.25),pin:true,scrub:.7,invalidateOnRefresh:true,anticipatePin:1,onUpdate:s=>update(s.progress)}});
  return()=>{cards.forEach(c=>c.classList.remove('act'));};
});
mm.add('(max-width:1100px)',()=>{
  const vp=$('.proc-viewport');vp.style.overflowX='auto';vp.style.marginRight='calc(-1*var(--pad))';vp.style.scrollbarWidth='none';
  $$('.pcard').forEach(c=>c.classList.add('act'));
  return()=>{vp.style.overflowX='';};
});

/* CTA headline */
if(!reduce)gsap.from('.cta .eyebrow,.cta .link',{y:30,opacity:0,duration:1.2,ease:'expo.out',stagger:.15,scrollTrigger:{trigger:'.cta',start:'top 75%',once:true}});

/* work: stacked cards scale back as the next one arrives */
mm.add('(min-width:701px)',()=>{
  if(reduce)return;
  const cards=$$('.scard');
  cards.forEach((c,i)=>{const nxt=cards[i+1];if(!nxt)return;
    gsap.to(c,{scale:.93,ease:'none',scrollTrigger:{trigger:nxt,start:'top 88%',end:'top 18%',scrub:true}});
    gsap.to($('.dim',c),{opacity:.6,ease:'none',scrollTrigger:{trigger:nxt,start:'top 88%',end:'top 18%',scrub:true}});});
});
/* reel drag */
(function(){const r=$('#reel');let d=false,sx=0,sl=0,moved=false;
  r.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;d=true;moved=false;sx=e.clientX;sl=r.scrollLeft;r.classList.add('drag');});
  addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-sx;if(Math.abs(dx)>4)moved=true;r.scrollLeft=sl-dx;});
  addEventListener('pointerup',()=>{d=false;r.classList.remove('drag');});
  r.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();}},true);
  if(!reduce)gsap.from('.rcard',{y:80,opacity:0,duration:1.3,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:r,start:'top 88%',once:true}});})();

/* clients */
if(!reduce)gsap.from('#logos>div',{opacity:0,y:30,duration:1,ease:'expo.out',stagger:{each:.05,from:'start'},scrollTrigger:{trigger:'#logos',start:'top 85%',once:true}});

/* programmes fan: stack, then fan, then row, scrubbed by scroll */
mm.add('(min-width:701px)',()=>{
  const fan=$('#fan'),cards=$$('.fcard',fan);const n=cards.length;
  if(reduce){return;}
  const geo=()=>{const W=fan.clientWidth,cw=cards[0].offsetWidth,ch=cards[0].offsetHeight;return{W,cw,ch};};
  const rowRot=[-3,2.4,-1.6,3,-2.6,2,-3.4];
  const stack=i=>{const{W,cw}=geo();return{x:(W-cw)/2,y:30,rotation:(i-3)*1.4,zIndex:i<4?i:n-i}};
  const fanP=i=>{const{W,cw}=geo();const k=i-(n-1)/2;return{x:(W-cw)/2+k*(Math.min(W/(n+1),150)),y:Math.abs(k)*Math.abs(k)*7+10,rotation:k*8,zIndex:i<4?i:n-i}};
  const row=i=>{const{W,cw}=geo();const gap=(W-cw)/(n-1);return{x:i*gap,y:(i%2?26:0),rotation:rowRot[i],zIndex:i}};
  gsap.set(cards,{...{},x:i=>stack(i).x,y:i=>stack(i).y,rotation:i=>stack(i).rotation,zIndex:i=>stack(i).zIndex});
  const tl=gsap.timeline({scrollTrigger:{trigger:fan,start:'top 85%',end:'bottom 55%',scrub:.8,invalidateOnRefresh:true}});
  tl.to(cards,{x:i=>fanP(i).x,y:i=>fanP(i).y,rotation:i=>fanP(i).rotation,ease:'power2.out',duration:1,stagger:0});
  tl.to(cards,{x:i=>row(i).x,y:i=>row(i).y,rotation:i=>row(i).rotation,zIndex:i=>row(i).zIndex,ease:'power2.inOut',duration:1.2});
  return()=>{gsap.set(cards,{clearProps:'all'});};
});
const modal=$('#modal'),mcard=$('#modalCard');
function openModal(i){const p=PROG[i];mcard.innerHTML=`<div class="mh"><div><small>${p.no} · ${esc(p.sub)}</small><h3>${esc(p.n)}</h3></div><button class="x" aria-label="Close">✕</button></div><div class="role">${esc(p.role)}</div><p>${esc(p.bio)}</p><ul>${p.list.map(l=>`<li>${esc(l)}</li>`).join('')}</ul><div class="fact"><span>${esc(p.fact[0])}</span><b>${esc(p.fact[1])}</b></div>`;
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');lenis&&lenis.stop();$('.x',mcard).addEventListener('click',closeModal);$('.x',mcard).focus();}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');lenis&&lenis.start();}
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
$('#fan').addEventListener('click',e=>{const c=e.target.closest('.fcard');if(!c)return;if(c.hasAttribute('data-you')){scrollTo('#contact');return;}openModal(+c.dataset.i);});
$('#fan').addEventListener('keydown',e=>{if(e.key==='Enter'){const c=e.target.closest('.fcard');if(c)c.click();}});

/* journey */
(function(){const items=$$('.jitem');
  items[0].classList.add('act');
  items.forEach(el=>el.addEventListener('mouseenter',()=>{items.forEach(x=>x.classList.remove('act'));el.classList.add('act');}));
  $('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
    const c=b.dataset.c;items.forEach(el=>el.classList.toggle('hid',c!=='All'&&el.dataset.cat!==c));renumber();items.forEach(x=>x.classList.remove('act'));const f=items.find(x=>!x.classList.contains('hid'));f&&f.classList.add('act');ScrollTrigger.refresh();});
  if(!reduce)gsap.from(items,{y:40,opacity:0,duration:1.2,ease:'expo.out',stagger:.09,scrollTrigger:{trigger:'#jlist',start:'top 88%',once:true}});
})();
$('#availForm').addEventListener('submit',e=>{e.preventDefault();location.href='mailto:samuelolawusi01@gmail.com?subject='+encodeURIComponent('Project enquiry')+'&body='+encodeURIComponent('Hi Samuel, I would like to talk about a project. You can reach me at '+$('#availEmail').value);});

/* footer giant word + clock */
if(!reduce)gsap.from('.giant',{yPercent:30,opacity:0,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:'.giant',start:'top 100%',once:true}});
(function(){const c=$('#clock');const f=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'Africa/Lagos'});
  function tick(){const p=f.formatToParts(new Date()).reduce((a,x)=>(a[x.type]=x.value,a),{});c.innerHTML=`${p.hour}:${p.minute}:<i>${p.second}</i>`;const h=+p.hour;const open=h>=8&&h<21;$('#statusTxt').textContent=open?'Online · I reply within a day':'Away · I reply by 9am';$('#statusDot').style.background=open?'#34d399':'#94a3b8';$('#statusDot').style.boxShadow=open?'0 0 10px #34d399':'none';}
  tick();setInterval(tick,1000);})();
$('#toTop').addEventListener('click',()=>scrollTo(0));

/* header: hide on scroll down, active nav */
(function(){const h=$('#hdr');let last=0;const upd=y=>{if(y>last&&y>400)h.classList.add('hide');else h.classList.remove('hide');last=y;};
  if(lenis)lenis.on('scroll',e=>upd(e.scroll));else addEventListener('scroll',()=>upd(scrollY),{passive:true});
  $$('[data-section]').forEach(s=>{const id=s.id==='cta'?null:s.id;if(!id)return;ScrollTrigger.create({trigger:s,start:'top 45%',end:'bottom 45%',onToggle:self=>{if(self.isActive){$$('.pill a[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===id));}}});});})();

window.addEventListener('load',()=>setTimeout(()=>ScrollTrigger.refresh(),400));
})();
