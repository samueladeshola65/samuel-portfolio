/* Site assistant. Answers from knowledge.js, then hands over to Samuel on WhatsApp or email. */
(function(){
'use strict';
const KB=window.ASSISTANT_KB; if(!KB) return;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const STOP=new Set('a an the and or of to in on for with is are was were be do does did can could would should will you your yours i me my we our us it its this that these those at by from as about tell what how who when where why which any some have has had not no yes please hi hello hey there more'.split(' '));
const stem=w=>w.replace(/(ing|ers|er|ed|es|s)$/,'');
const tok=t=>t.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(w=>w&&!STOP.has(w)).map(stem);
const docs=KB.entries.map(e=>({e,t:new Set(tok(e.k))}));
const df={};docs.forEach(d=>d.t.forEach(w=>df[w]=(df[w]||0)+1));
const N=docs.length, idf=w=>Math.log(1+N/(1+(df[w]||0)));
function match(q){
  const qt=tok(q);if(!qt.length)return null;let best=null,bs=0;
  docs.forEach(d=>{let s=0;qt.forEach(w=>{if(d.t.has(w))s+=idf(w);});s=s/Math.sqrt(qt.length);if(s>bs){bs=s;best=d.e;}});
  return bs>=1.05?best:null;
}
const link=s=>esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g,(m,t,u)=>`<a href="${u}"${/^https?:/.test(u)?' target="_blank" rel="noopener"':''}>${t}</a>`);

/* ---------- UI ---------- */
const root=document.createElement('div');root.className='ai';
root.innerHTML=`
<button class="ai-fab" id="aiFab" aria-label="Ask Samuel's assistant" aria-expanded="false"><span class="ai-fab-ic"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/></svg></span><span class="ai-fab-t">Ask my assistant</span></button>
<section class="ai-panel" id="aiPanel" aria-hidden="true" aria-label="Samuel's assistant">
  <header class="ai-h"><img src="assets/img/samuel-hero.webp" alt=""><div><b>Samuel's assistant</b><small><i></i>Answers from this site</small></div><button class="ai-x" id="aiX" aria-label="Close">✕</button></header>
  <div class="ai-body" id="aiBody" data-lenis-prevent></div>
  <form class="ai-form" id="aiForm"><input id="aiIn" type="text" placeholder="Ask about services, work or hiring" autocomplete="off" aria-label="Your question"><button type="submit" aria-label="Send"><svg viewBox="0 0 16 16" width="16"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form>
  <p class="ai-note">Automated answers from this website. For anything else, I pass you to Samuel.</p>
</section>`;
document.body.appendChild(root);
const fab=$('#aiFab'),panel=$('#aiPanel'),body=$('#aiBody'),form=$('#aiForm'),inp=$('#aiIn');
let hist=[],opened=false;
try{hist=JSON.parse(sessionStorage.getItem('ai-h')||'[]');}catch(e){}
const save=()=>{try{sessionStorage.setItem('ai-h',JSON.stringify(hist.slice(-30)));}catch(e){}};
function scroll(){body.scrollTop=body.scrollHeight;}
function add(role,html,opts={}){
  const d=document.createElement('div');d.className='ai-m '+role;d.innerHTML=html;body.appendChild(d);
  if(opts.chips&&opts.chips.length){const c=document.createElement('div');c.className='ai-chips';opts.chips.forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',()=>ask(t));c.appendChild(b);});body.appendChild(c);}
  if(opts.handoff){body.appendChild(handoffEl(opts.q));}
  scroll();return d;
}
function convo(q){const last=hist.filter(h=>h.r==='me').slice(-3).map(h=>h.t);return (last.length?last:[q]).filter(Boolean).join(' | ');}
function handoffEl(q){
  const msg=`Hi Samuel, I was on your website and have a question: ${q||'I would like to talk about a project.'}`;
  const wa=`https://wa.me/${KB.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
  const em=`mailto:${KB.contact.email}?subject=${encodeURIComponent('Question from your website')}&body=${encodeURIComponent(msg+'\n\nMy name:\nMy email:\n')}`;
  const d=document.createElement('div');d.className='ai-hand';
  d.innerHTML=`<a class="ai-b wa" href="${wa}" target="_blank" rel="noopener">Continue on WhatsApp</a><a class="ai-b" href="${em}">Email Samuel</a><a class="ai-b" href="${KB.contact.upwork}" target="_blank" rel="noopener">Upwork profile</a>`;
  return d;
}
function typing(){const d=document.createElement('div');d.className='ai-m bot ai-typing';d.innerHTML='<i></i><i></i><i></i>';body.appendChild(d);scroll();return d;}
function reply(q){
  const t=q.toLowerCase().trim();
  if(/^(hi|hello|hey|good (morning|afternoon|evening)|howdy)\b/.test(t)&&t.split(/\s+/).length<4)return{a:'Hello! What would you like to know about Samuel’s work?',f:KB.starters};
  if(/^(thanks|thank you|thx|great|cool|ok|okay)\b/.test(t))return{a:'You are welcome! If you would like to take it further, Samuel replies personally.',handoff:true};
  if(/\b(human|person|real person|speak to|talk to samuel|talk to someone|agent please)\b/.test(t))return{a:'Of course. Here is the fastest way to reach Samuel.',handoff:true};
  const m=match(q);
  if(m)return{a:m.a,f:m.f,handoff:m.handoff};
  return{a:'I do not have that detail on this site, and I would rather not guess. Samuel can answer it personally. Send him your question here and he will reply.',handoff:true,f:['What services do you offer?','How can I hire Samuel?']};
}
async function ask(q){
  q=q.trim();if(!q)return;inp.value='';
  add('me',esc(q));hist.push({r:'me',t:q});
  const ty=typing();
  let r=null;
  if(window.ASSISTANT_ENDPOINT){ /* optional: plug in a real language model server here */
    try{const res=await fetch(window.ASSISTANT_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,history:hist.slice(-8)})});const j=await res.json();if(j&&j.reply)r={a:j.reply,handoff:!!j.handoff};}catch(e){}
  }
  if(!r)r=reply(q);
  await new Promise(ok=>setTimeout(ok,500+Math.min(900,r.a.length*5)));
  ty.remove();add('bot',link(r.a),{chips:r.f,handoff:r.handoff,q:convo(q)});hist.push({r:'bot',t:r.a});save();
}
form.addEventListener('submit',e=>{e.preventDefault();ask(inp.value);});
function open(){
  panel.classList.add('open');panel.setAttribute('aria-hidden','false');fab.setAttribute('aria-expanded','true');root.classList.add('is-open');
  if(!opened){opened=true;if(!body.children.length)add('bot',esc(KB.greetings),{chips:KB.starters});}
  setTimeout(()=>inp.focus({preventScroll:true}),350);scroll();
}
function close(){panel.classList.remove('open');panel.setAttribute('aria-hidden','true');fab.setAttribute('aria-expanded','false');root.classList.remove('is-open');}
fab.addEventListener('click',()=>panel.classList.contains('open')?close():open());
$('#aiX').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
/* hide while the full screen menu is open */
const ovEl=document.getElementById('ov');
if(ovEl)new MutationObserver(()=>{root.classList.toggle('hid',ovEl.getAttribute('aria-hidden')==='false');}).observe(ovEl,{attributes:true,attributeFilter:['aria-hidden']});
/* gentle nudge after a while */
setTimeout(()=>{if(!panel.classList.contains('open')&&!sessionStorage.getItem('ai-nudge')){fab.classList.add('nudge');sessionStorage.setItem('ai-nudge','1');setTimeout(()=>fab.classList.remove('nudge'),6000);}},9000);
window.openAssistant=open;
})();
