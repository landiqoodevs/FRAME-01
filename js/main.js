"use strict";
const CATS=[["wedding","Wedding"],["pre-wedding","Pre-Wedding"],["fashion","Fashion & Editorial"],["portrait","Portrait"],["family","Maternity & Family"],["events","Events"],["commercial","Commercial & Product"],["films","Cinematic Films"]];
const SERV=[
["wedding","Wedding Photography","Unhurried, honest coverage of the day as it unfolds."],
["pre-wedding","Pre-Wedding Photography","Story-led sessions in locations that suit the two of you."],
["fashion","Fashion & Editorial","Styled shoots with a clear concept and strong lighting."],
["portrait","Portrait Photography","Individual and personal-brand portraits with character."],
["family","Maternity & Family Photography","Quiet, warm images of the people who matter most."],
["events","Events & Celebrations","Candid coverage of gatherings, launches and milestones."],
["commercial","Commercial & Product Photography","Clean, considered imagery for brands and catalogues."],
["films","Cinematic Films","Short films that carry motion, sound and mood."]];
/* Sample projects — all text is placeholder */
const P=[
{id:"quiet-vows",t:"Quiet Vows",c:"wedding",y:2025,l:"Location TBC",d:"Sample project. Replace with a short description of the shoot.",f:1},
{id:"golden-hour-pair",t:"Golden Hour Pair",c:"pre-wedding",y:2025,l:"Location TBC",d:"Sample project. Replace with a short description of the shoot.",f:1},
{id:"concrete-silk",t:"Concrete & Silk",c:"fashion",y:2024,l:"Studio",d:"Sample project. Replace with a short description of the shoot.",f:1},
{id:"north-light",t:"North Light",c:"portrait",y:2024,l:"Studio",d:"Sample project. Replace with a short description of the shoot.",f:1},
{id:"first-weeks",t:"First Weeks",c:"family",y:2025,l:"Home session",d:"Sample project. Replace with a short description of the shoot.",f:1},
{id:"after-dark",t:"After Dark",c:"events",y:2024,l:"Location TBC",d:"Sample project. Replace with a short description of the shoot.",f:0},
{id:"still-objects",t:"Still Objects",c:"commercial",y:2025,l:"Studio",d:"Sample project. Replace with a short description of the shoot.",f:0},
{id:"slow-motion",t:"Slow Motion",c:"films",y:2025,l:"Location TBC",d:"Sample project. Replace with a short description of the shoot.",f:0}
].map((p,i)=>({...p,cover:img(p.id,900,1100),gallery:[1,2,3,4,5,6].map(n=>img(p.id+n,n%2?1000:800,n%2?750:1000))}));
const catName=k=>(CATS.find(c=>c[0]===k)||[,k])[1];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pic=(src,alt,w,h,eager)=>`<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" onerror="this.style.visibility='hidden'">`;
const wa=(txt)=>`https://wa.me/${CFG.whatsapp}${txt?'?text='+encodeURIComponent(txt):''}`;

/* ============ TEMPLATES ============ */
const card=p=>`<a class="card rv" href="#/p/${p.id}">${pic(p.cover,p.t+' — '+catName(p.c)+' photography',900,1100)}<span class="hv">View project</span><div class="cap"><div><small>${catName(p.c)}</small><h3>${esc(p.t)}</h3></div><span>${p.y} · ${esc(p.l)}</span></div></a>`;
const catList=()=>`<div class="cats">${CATS.map((c,i)=>`<a class="rv" href="#/work/${c[0]}"><span>0${i+1}</span><span>${c[1]}</span><span aria-hidden="true">→</span></a>`).join('')}</div>`;
const V={};
V.home=()=>`
<section class="hero"><div class="wrap g"><div>
<p class="lab">Photography studio · Now booking</p>
<h1 style="margin-top:1rem">We capture <em>what words</em> cannot.</h1>
<p>${CFG.tagline}</p>
<div class="row"><a class="btn p" href="#/work">Explore our work</a><a class="btn" href="#/contact">Book a session</a></div>
<div class="scr"><i></i>Scroll</div></div>
<div class="hi">${pic(img('hero',1000,1250),'Featured photograph from the studio, placeholder image',1000,1250,1)}<span class="meta">Index 01 · Focus: Portrait</span></div></div></section>
<section><div class="wrap"><div class="sh"><div><p class="lab">01 — Featured</p><h2 style="margin-top:.6rem">Selected perspectives</h2></div><a class="btn" href="#/work">All work</a></div>
<div class="grid">${P.filter(p=>p.f).map(card).join('')}</div></div></section>
<section class="light"><div class="wrap two"><div><p class="lab">02 — Studio</p><h2 style="margin:.8rem 0">More than a moment.</h2>
<p style="color:#333">We approach every shoot as a conversation between light, place and people. This text is a placeholder: describe your studio's approach here.</p><a class="btn" style="border-color:#171717" href="#/about">About the studio</a></div>
${pic(img('studio',900,1100),'Photographer at work, placeholder image',900,1100)}</div></section>
<section><div class="wrap"><div class="sh"><div><p class="lab">03 — Capabilities</p><h2 style="margin-top:.6rem">Disciplines</h2></div></div>${catList()}</div></section>
<section class="stm">${pic(img('statement',1600,900),'Atmospheric landscape, placeholder image',1600,900)}<h2 class="rv">Every frame has a <em>point of view.</em></h2></section>
<section class="light"><div class="wrap"><p class="lab">04 — Kind words</p><h2 style="margin-top:.6rem">Sample testimonials</h2>
<div class="tq">${[["Placeholder testimonial text. Replace with a real client quote.","Sample client A"],["Placeholder testimonial text. Replace with a real client quote.","Sample client B"],["Placeholder testimonial text. Replace with a real client quote.","Sample client C"]].map(t=>`<figure class="rv"><blockquote>“${t[0]}”</blockquote><figcaption>${t[1]} · Demo content</figcaption></figure>`).join('')}</div></div></section>
<section><div class="wrap"><div class="sh"><div><p class="lab">05 — Social</p><h2 style="margin-top:.6rem">On the feed</h2></div><a class="btn" href="${CFG.instagram}" target="_blank" rel="noopener">Follow on Instagram</a></div>
<div class="ig">${[1,2,3,4,5,6].map(n=>`<a href="${CFG.instagram}" target="_blank" rel="noopener" aria-label="Open Instagram profile (placeholder image ${n})">${pic(img('ig'+n,400,400),'Placeholder Instagram tile',400,400)}</a>`).join('')}</div>
<p style="font-size:.75rem;color:var(--gr);margin-top:.8rem">Placeholder images — not live Instagram content.</p></div></section>
<section class="cta"><div class="wrap"><p class="lab">06 — Begin</p><h2>Let’s create something timeless.</h2><div class="row"><a class="btn p" href="#/contact">Book a shoot</a><a class="btn" href="${wa('Hello! I would like to book a shoot.')}" target="_blank" rel="noopener">WhatsApp us</a></div></div></section>`;

V.work=(cat)=>{const k=CATS.some(c=>c[0]===cat)?cat:'all';return `
<section class="pg"><div class="wrap"><p class="lab">Portfolio</p><h1 style="font-size:clamp(2.4rem,8vw,7rem);margin:.6rem 0 2rem">Work</h1>
<div class="flt" role="group" aria-label="Filter by category">${[['all','All'],...CATS].map(c=>`<button data-f="${c[0]}" aria-pressed="${c[0]===k}">${c[1]}</button>`).join('')}</div>
<div class="grid" id="pg" aria-live="polite"></div></div></section>`};
const fill=k=>{const g=$('#pg');if(!g)return;const l=P.filter(p=>k==='all'||p.c===k);
 g.innerHTML=l.length?l.map(card).join(''):`<p class="empty" style="grid-column:1/-1">No projects in this category yet.</p>`;
 $$('.card',g).forEach((e,i)=>{e.style.transitionDelay=i*40+'ms';requestAnimationFrame(()=>e.classList.add('in'))});
 $$('.flt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k))};

V.project=id=>{const i=P.findIndex(p=>p.id===id);if(i<0)return V.nf();const p=P[i],pv=P[(i+P.length-1)%P.length],nx=P[(i+1)%P.length];return `
<section class="pg"><div class="wrap"><a href="#/work" class="lab">← Back to portfolio</a>
<h1 style="font-size:clamp(2.4rem,8vw,7rem);margin:1rem 0">${esc(p.t)}</h1>
<div class="pd">${pic(p.cover.replace('900/1100','1400/880'),p.t+' cover',1400,880,1)}<dl>
<div><dt>Category</dt><dd>${catName(p.c)}</dd></div><div><dt>Year</dt><dd>${p.y}</dd></div><div><dt>Location</dt><dd>${esc(p.l)}</dd></div><div><dt>About</dt><dd>${esc(p.d)}</dd></div>
<a class="btn p" href="#/contact">Book a shoot like this</a></dl></div>
<div class="gal">${p.gallery.map((g,n)=>`<button data-lb="${n}" aria-label="Open image ${n+1} of ${p.gallery.length}">${pic(g,p.t+' photo '+(n+1),n%2?1000:800,n%2?750:1000)}</button>`).join('')}</div>
<div class="pn"><a class="btn" href="#/p/${pv.id}">← ${esc(pv.t)}</a><a class="btn" href="#/p/${nx.id}">${esc(nx.t)} →</a></div></div></section>`};

V.services=()=>`<section class="pg"><div class="wrap"><p class="lab">Services</p><h1 style="font-size:clamp(2.4rem,8vw,7rem);margin:.6rem 0 2rem">What we shoot</h1>
${SERV.map(s=>`<article class="sv rv"><div><h2 style="font-size:clamp(1.6rem,3.5vw,3rem)">${s[1]}</h2><p>${s[2]}</p><a class="btn" href="#/contact/${s[0]}">Enquire</a></div>${pic(img('sv-'+s[0],900,560),s[1]+' placeholder image',900,560)}</article>`).join('')}</div></section>`;

V.about=()=>`<section class="pg"><div class="wrap two"><div><p class="lab">About</p><h1 style="font-size:clamp(2.4rem,7vw,6rem);margin:.6rem 0">A studio with a point of view.</h1>
<p>Placeholder: introduce the studio and the people behind it. Facts such as founding year, team and credentials are intentionally left blank.</p>
<p><b>Philosophy.</b> Placeholder — what you believe good photography is.<br><b>Approach.</b> Placeholder — how you plan, direct and edit a shoot.<br><b>Storytelling.</b> Placeholder — how images are sequenced into a story.</p>
<a class="btn p" href="#/contact">Get in touch</a></div>${pic(img('about',900,1100),'Studio interior, placeholder image',900,1100)}</div></section>`;

V.contact=pre=>`<section class="pg"><div class="wrap ct"><div><p class="lab">Contact · Booking</p><h1 style="font-size:clamp(2.4rem,7vw,6rem);margin:.6rem 0">Book a shoot</h1>
<p style="color:#bdbcb7">Fill in the form and your enquiry opens in WhatsApp, ready for you to review and send. Nothing is sent until you press send in WhatsApp.</p>
<address><a href="${wa('')}" target="_blank" rel="noopener">WhatsApp: ${CFG.whatsapp}</a><a href="tel:${CFG.phone.replace(/\s/g,'')}">Call: ${CFG.phone}</a><a href="mailto:${CFG.email}">${CFG.email}</a><span>${CFG.location}</span></address></div>
<form id="fm" novalidate><div class="f2"><div><label for="n">Full name *</label><input id="n" name="n" autocomplete="name" required><div class="er" id="e-n"></div></div>
<div><label for="p">Phone *</label><input id="p" name="p" type="tel" autocomplete="tel" inputmode="tel" required><div class="er" id="e-p"></div></div></div>
<div class="f2"><div><label for="m">Email (optional)</label><input id="m" name="m" type="email" autocomplete="email"><div class="er" id="e-m"></div></div>
<div><label for="s">Service *</label><select id="s" name="s" required><option value="">Select…</option>${CATS.map(c=>`<option value="${c[0]}"${c[0]===pre?' selected':''}>${c[1]}</option>`).join('')}</select><div class="er" id="e-s"></div></div></div>
<div class="f2"><div><label for="d">Shoot date</label><input id="d" name="d" type="date"></div><div><label for="l">Location *</label><input id="l" name="l" autocomplete="address-level2" required><div class="er" id="e-l"></div></div></div>
<div><label for="g">Message</label><textarea id="g" name="g"></textarea></div>
<button class="btn p" type="submit">Continue in WhatsApp</button><div id="res" role="status"></div></form></div></section>`;
V.nf=()=>`<section class="pg"><div class="wrap"><h1>Not found</h1><p style="margin:1rem 0"><a class="btn" href="#/">Go home</a></p></div></section>`;

/* ============ CHROME ============ */
const NAV=[["#/","Home","home"],["#/work","Work","work"],["#/services","Services","services"],["#/about","About","about"],["#/contact","Contact","contact"]];
$('#logo').innerHTML=CFG.name.replace('/','<b>/</b>');
$('#lk').innerHTML=NAV.map(n=>`<a href="${n[0]}" data-k="${n[2]}">${n[1]}</a>`).join('')+`<a class="btn p" href="#/contact">Book a Shoot</a>`;
$('#ft').innerHTML=`<div class="fg"><div><div class="logo">${CFG.name.replace('/','<b>/</b>')}</div><p style="margin-top:.8rem;max-width:30ch">${CFG.tagline}</p></div>
<div><h4>Navigate</h4>${NAV.map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}</div>
<div><h4>Categories</h4>${CATS.slice(0,5).map(c=>`<a href="#/work/${c[0]}">${c[1]}</a>`).join('')}</div>
<div><h4>Contact</h4><a href="${wa('')}" target="_blank" rel="noopener">WhatsApp</a><a href="tel:${CFG.phone.replace(/\s/g,'')}">${CFG.phone}</a><a href="mailto:${CFG.email}">${CFG.email}</a><a href="${CFG.instagram}" target="_blank" rel="noopener">Instagram</a></div></div>
<p class="cp">© ${CFG.year} ${CFG.name}. Demo site with placeholder content and images.</p>`;
const tg=$('#tg'),lk=$('#lk');
const menu=o=>{lk.classList.toggle('o',o);tg.setAttribute('aria-expanded',o);tg.textContent=o?'CLOSE':'MENU';document.body.style.overflow=o?'hidden':''};
tg.onclick=()=>menu(!lk.classList.contains('o'));
lk.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('scroll',()=>$('#hd').classList.toggle('s',scrollY>40),{passive:true});

/* ============ ROUTER ============ */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
let cur=null;
function route(){
 const [,r='',a='',b='']=(location.hash||'#/').replace('#','').split('/');
 let html,key=r||'home';
 if(r==='work'){html=V.work(a);key='work'}
 else if(r==='p'){html=V.project(a);key='work'}
 else if(r==='contact')html=V.contact(a);
 else if(V[r])html=V[r]();
 else if(!r)html=V.home();
 else{html=V.nf();key=''}
 $('#main').innerHTML=html;
 cur=r==='p'?P.find(p=>p.id===a):null;
 if(r==='work')fill(a&&CATS.some(c=>c[0]===a)?a:'all');
 $$('#lk a[data-k]').forEach(l=>{const on=l.dataset.k===key;l.classList.toggle('on',on);on?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current')});
 $$('.rv').forEach(e=>io.observe(e));
 const t=cur?cur.t+' — ':r&&V[r]?r[0].toUpperCase()+r.slice(1)+' — ':'';
 document.title=t+CFG.name+' Photography Studio';
 scrollTo(0,0);
}
addEventListener('hashchange',route);

/* filters (delegated) */
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-f]');
 if(f){history.replaceState(null,'','#/work'+(f.dataset.f==='all'?'':'/'+f.dataset.f));fill(f.dataset.f)}
 const g=e.target.closest('[data-lb]');
 if(g&&cur)openLB(+g.dataset.lb,g);
});

/* ============ LIGHTBOX ============ */
const lb=$('#lb'),li=$('img',lb);let idx=0,opener=null,tx=0;
function showLB(){const s=cur.gallery;li.src=s[idx].replace(/\/\d+\/\d+$/,'/1600/1100');li.alt=cur.t+' photo '+(idx+1);$('#lbc').textContent=`${idx+1} / ${s.length}`;
 $('.lp',lb).disabled=idx===0;$('.ln',lb).disabled=idx===s.length-1;$$('.lp,.ln',lb).forEach(b=>b.style.opacity=b.disabled?.3:1)}
function openLB(i,from){idx=i;opener=from;showLB();lb.classList.add('o');document.body.style.overflow='hidden';$('.lc',lb).focus()}
function closeLB(){lb.classList.remove('o');document.body.style.overflow='';opener&&opener.focus()}
const step=d=>{const n=idx+d;if(cur&&n>=0&&n<cur.gallery.length){idx=n;showLB()}};
$('.lc',lb).onclick=closeLB;$('.lp',lb).onclick=()=>step(-1);$('.ln',lb).onclick=()=>step(1);
lb.onclick=e=>{if(e.target===lb)closeLB()};
lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)step(d<0?1:-1)});
document.addEventListener('keydown',e=>{
 if(lb.classList.contains('o')){
  if(e.key==='Escape')closeLB();else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1);
  else if(e.key==='Tab'){const b=$$('button:not(:disabled)',lb),f=b[0],l=b[b.length-1];
   if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}}
 }else if(e.key==='Escape')menu(false);
});

/* ============ CONTACT FORM ============ */
document.addEventListener('submit',e=>{
 if(e.target.id!=='fm')return;e.preventDefault();
 const f=e.target,v=n=>f.elements[n].value.trim(),err={};
 if(v('n').length<2)err.n='Please enter your full name.';
 if(!/^\+?[\d\s\-()]{8,16}$/.test(v('p'))||v('p').replace(/\D/g,'').length<8)err.p='Enter a valid phone number (8–15 digits).';
 if(v('m')&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('m')))err.m='Enter a valid email address.';
 if(!v('s'))err.s='Please choose a service.';
 if(!v('l'))err.l='Please enter a location.';
 ['n','p','m','s','l'].forEach(k=>{$('#e-'+k).textContent=err[k]||'';f.elements[k].setAttribute('aria-invalid',!!err[k])});
 const bad=Object.keys(err)[0];if(bad){f.elements[bad].focus();return}
 const msg=`New enquiry — ${CFG.name}\nName: ${v('n')}\nPhone: ${v('p')}\nEmail: ${v('m')||'—'}\nService: ${catName(v('s'))}\nDate: ${v('d')||'—'}\nLocation: ${v('l')}\nMessage: ${v('g')||'—'}`;
 const w=open(wa(msg),'_blank','noopener');
 $('#res').innerHTML=`<div class="ok">Your enquiry is ready in WhatsApp. Please press send there to complete it. ${w?'':`If it didn’t open, <a href="${wa(msg)}" target="_blank" rel="noopener" style="color:var(--li)">tap here</a>.`}</div>`;
});

route();
