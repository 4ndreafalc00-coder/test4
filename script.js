/* ============ 📅 CAMBIA QUI LA DATA DEL COUNTDOWN (unica variabile) ============
   Formato: "AAAA-MM-GGTHH:MM:SS" (ora locale). 200º giorno = 9 dicembre 2026. */
const TARGET_DATE = "2026-12-09T00:00:00";

/* ⏱️ COUNTDOWN CHE PARTE QUANDO LEI APRE IL SITO (premendo "Play Music" / "Continue").
   Con 0 (consigliato) vale la data fissa TARGET_DATE: prima di quel momento vede solo il countdown, il resto del sito resta nascosto;
   se apre il sito il 9 (o dopo) vedi OPEN_COUNTDOWN_SECONDS qui sotto. Con un numero (es. 20) conta quei secondi dall'apertura. */
const START_ON_OPEN_SECONDS = 5;

/* 🎁 APERTURA DAL 9 DICEMBRE IN POI: se lei apre il sito il giorno stesso (a qualsiasi ora) o dopo,
   non aspetta mezzanotte (già passata): il countdown finale dura questi secondi dall'apertura, poi parte la festa
   con effetti, scroll e lettera. Metti 0 per far partire tutto subito, senza attesa. */
const OPEN_COUNTDOWN_SECONDS = 5;
/* ================================================================================ */

const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const LETTER = [
"Ciao Bimba,",
"se stai leggendo queste parole significa che volevo regalarti qualcosa di diverso. Non un oggetto, ma un posto tutto nostro, dove ogni dettaglio parla di noi.",
"Sono passati quasi sette mesi da quando siamo insieme e tra poco festeggeremo 200 giorni. Magari per qualcuno sono solo numeri, ma per me rappresentano 200 giorni pieni di emozioni, sorrisi e momenti che porterò sempre con me.",
"Ci sono tante cose che amo di te, ma più di tutte i tuoi occhi. Ogni volta che li guardo ritrovo una pace che non riesco a spiegare. Con te mi sento calmo, felice e semplicemente bene, come se tutto il resto per un attimo smettesse di fare rumore.",
"Se dovessi scegliere un ricordo da conservare per sempre, sceglierei noi due su quei lettini in piscina. Non perché fosse successo qualcosa di straordinario, ma perché eri lì con me. Ed è questo che rende speciali i momenti: la tua presenza.",
"Sei bella, dolce e simpatica, ma quello che mi fa innamorare ogni giorno è il modo in cui riesci a farmi sentire. Mi fai venire voglia di essere una persona migliore e di costruire qualcosa di grande insieme a te.",
"Forse non te lo dico abbastanza, ma quando immagino il mio futuro, ci sei sempre tu. Sì, sogno davvero un giorno di sposarti. Non so cosa ci riserverà la vita, ma so che ogni giorno con te è un giorno che sceglierei ancora.",
"Grazie per ogni sorriso, ogni abbraccio, ogni momento passato insieme. Grazie per essere la mia Bimba.",
"Buon 200º giorno insieme, amore.",
"Ti amo, oggi, domani e in tutti i giorni che verranno."];

/* ---------- Loader ---------- */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('off'), 900));

/* ---------- Cielo: stelle, particelle, stelle cadenti ---------- */
const sky = $('#sky'), sc = sky.getContext('2d');
let W, H, stars = [], shoots = [];
function size(){ const r = Math.min(devicePixelRatio, 2); [sky, fx].forEach(c => { c.width = innerWidth*r; c.height = innerHeight*r; c.getContext('2d').setTransform(r,0,0,r,0,0); }); W = innerWidth; H = innerHeight;
  stars = Array.from({length: W < 700 ? 70 : 140}, () => ({x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.3+.2, p:Math.random()*6, v:Math.random()*.15+.03})); }
const fx = $('#fx'), fc = fx.getContext('2d'); size(); addEventListener('resize', size);
let parts = [];
function frame(t){
  sc.clearRect(0,0,W,H);
  for (const s of stars){ s.y -= s.v; if (s.y < 0) s.y = H;
    sc.globalAlpha = .35 + .65*Math.abs(Math.sin(t/1200 + s.p)); sc.fillStyle = '#f5ede1'; sc.beginPath(); sc.arc(s.x,s.y,s.r,0,7); sc.fill(); }
  if (!reduce && Math.random() < .006) shoots.push({x:Math.random()*W, y:Math.random()*H*.5, l:0});
  shoots = shoots.filter(o => o.l < 1);
  for (const o of shoots){ o.l += .02; o.x += 9; o.y += 4; sc.globalAlpha = 1 - o.l;
    const g = sc.createLinearGradient(o.x,o.y,o.x-90,o.y-40); g.addColorStop(0,'#fff'); g.addColorStop(1,'transparent');
    sc.strokeStyle = g; sc.lineWidth = 1.5; sc.beginPath(); sc.moveTo(o.x,o.y); sc.lineTo(o.x-90,o.y-40); sc.stroke(); }
  fc.clearRect(0,0,W,H);
  parts = parts.filter(p => p.life > 0);
  for (const p of parts){ p.x += p.vx; p.y += p.vy; p.vy += p.g; p.life--; p.rot += .08;
    fc.globalAlpha = Math.min(1, p.life/40); fc.fillStyle = p.c;
    if (p.heart){ fc.font = p.s+'px serif'; fc.fillText('❤', p.x, p.y); } else { fc.save(); fc.translate(p.x,p.y); fc.rotate(p.rot); fc.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); fc.restore(); } }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const COLORS = ['#e8c27a','#e39aa0','#f5ede1','#e0525f'];
function burst(x, y, n, heart){ for (let i=0;i<n;i++){ const a = Math.random()*6.28, v = Math.random()*7+2;
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,g:.09,life:120+Math.random()*80,s:heart?Math.random()*14+10:Math.random()*8+5,c:COLORS[i%4],heart,rot:0}); } }
function celebrate(){ for (let i=0;i<6;i++) setTimeout(() => burst(Math.random()*W, Math.random()*H*.6, 70, i%2), i*450);
  for (let i=0;i<30;i++) setTimeout(() => parts.push({x:Math.random()*W,y:H+10,vx:(Math.random()-.5)*1.2,vy:-(Math.random()*3+2),g:-.01,life:260,s:18,c:'#e39aa0',heart:true,rot:0}), i*150); }

/* ---------- Cursore e glow ---------- */
addEventListener('pointermove', e => { $('#glow').style.transform = `translate(${e.clientX - innerWidth/2}px,${e.clientY - innerHeight*.4}px)`;
  $('#cursor').style.left = e.clientX+'px'; $('#cursor').style.top = e.clientY+'px'; });

/* ---------- Start → modal → musica ---------- */
const audio = $('#audio');
$('#start').onclick = () => { $('#hero').classList.add('gone'); $('#modal').hidden = false; };
function enter(withMusic){
  $('#modal').hidden = true; $('#main').hidden = false; document.body.classList.remove('locked'); $('#mute').hidden = false;
  if (withMusic) audio.play().catch(() => {}); else $('#mute').classList.add('off');
  entered = true;
  const unlockAt = new Date(TARGET_DATE).getTime();
  target = START_ON_OPEN_SECONDS > 0 ? Date.now() + START_ON_OPEN_SECONDS*1000
         : Date.now() >= unlockAt ? Date.now() + OPEN_COUNTDOWN_SECONDS*1000   /* aperto il 9 (o dopo): il countdown finisce ora */
         : unlockAt;                                                           /* aperto prima: conta fino a mezzanotte del 9 */
  $('#main').classList.toggle('pre', target > Date.now());
  scrollTo(0,0); initReveal(); tick(); }
$('#play').onclick = () => enter(true); $('#skip').onclick = () => enter(false);
$('#mute').onclick = e => { audio.paused ? audio.play().catch(()=>{}) : audio.pause(); e.currentTarget.classList.toggle('off', audio.paused); };

/* ---------- Countdown ---------- */
let target = 0, fired = false, entered = false;
const pad = n => String(n).padStart(2,'0');
function tick(){
  let ms = target - Date.now(); const over = ms <= 0; if (over) ms = 0;
  const s = Math.floor(ms/1000);
  $('#d').textContent = pad(Math.floor(s/86400)); $('#h').textContent = pad(Math.floor(s%86400/3600));
  $('#m').textContent = pad(Math.floor(s%3600/60)); $('#s').textContent = pad(s%60);
  if (over){ $('#main').classList.remove('pre'); $('#count').classList.add('done'); $('.kicker').textContent = 'Happy 200 days, Bimba ❤️';
    if (!fired){ fired = true; celebrate(); setTimeout(() => $('#gallery').scrollIntoView(), 6500); } return; }
  setTimeout(tick, 1000 - Date.now()%1000);
}

/* ---------- Galleria: segnaposto, lightbox, parallax ---------- */
document.querySelectorAll('figure').forEach(f => { const i = f.querySelector('img'); if (!i) return;
  i.onerror = () => { i.style.visibility = 'hidden'; f.classList.add('ph'); };
  f.onclick = () => { if (f.classList.contains('ph')) return; $('#lightbox img').src = i.src; $('#lightbox').hidden = false; }; });
$('#lightbox').onclick = () => $('#lightbox').hidden = true;
addEventListener('keydown', e => e.key === 'Escape' && ($('#lightbox').hidden = true));
if (!reduce) addEventListener('scroll', () => requestAnimationFrame(() => document.querySelectorAll('figure').forEach(f => {
  const r = f.getBoundingClientRect(); if (r.bottom > 0 && r.top < H) f.style.transform = `translateY(${(r.top - H/2) * -f.dataset.speed}px)`; })), {passive:true});

/* ---------- Lettera con effetto macchina da scrivere ---------- */
function initReveal(){
  const paper = $('#paper');
  LETTER.forEach((t,i) => { const p = document.createElement('p'); p.dataset.t = t; if (i > LETTER.length-3) p.className = 'sig'; paper.append(p); });
  let started = false;
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !started){ started = true; o.disconnect(); write(0); } }, {threshold:.25}).observe(paper);
  function write(i){
    const p = paper.children[i]; if (!p) return;
    p.classList.add('show', 'type'); let n = 0; const t = p.dataset.t;
    (function step(){ n += reduce ? t.length : 2; p.textContent = t.slice(0,n);
      if (n < t.length) setTimeout(step, 22); else { p.classList.remove('type'); setTimeout(() => write(i+1), 500); } })(); }
}

/* ---------- Finale ---------- */
$('#last').onclick = () => { const f = $('#finale'); f.hidden = false; audio.volume = .6;
  requestAnimationFrame(() => requestAnimationFrame(() => f.classList.add('on'))); };

/* ===== V2: scia di cuori, cuori ambient, tilt 3D ===== */
let lastTrail = 0;
addEventListener('pointermove', e => { if (!entered || reduce || e.pointerType === 'touch' || e.timeStamp - lastTrail < 70) return; lastTrail = e.timeStamp;
  parts.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*.8,vy:-Math.random()*1.2,g:-.005,life:50,s:Math.random()*8+6,c:COLORS[Math.floor(Math.random()*4)],heart:Math.random()<.6,rot:0}); });
if (!reduce) setInterval(() => { if (!entered || document.hidden || parts.length > 160) return;
  parts.push({x:Math.random()*W,y:H+10,vx:(Math.random()-.5)*.6,vy:-(Math.random()*1.2+.6),g:0,life:Math.round(H/1.2),s:Math.random()*10+8,c:'#ff6b9d',heart:true,rot:0}); }, 1400);
document.addEventListener('pointermove', e => { const t = e.target.closest('#clock div,figure'); if (!t || e.pointerType === 'touch' || reduce) return;
  const r = t.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
  t.style.transition = 'transform .1s'; t.style.transform = `perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) scale(1.03)`; });
document.addEventListener('pointerout', e => { const t = e.target.closest('#clock div,figure'); if (t){ t.style.transition = 'transform .6s'; t.style.transform = ''; } });
document.addEventListener('click', e => burst(e.clientX, e.clientY, 14, true));

/* video della galleria: parte solo quando è visibile */
document.querySelectorAll('figure video').forEach(v => new IntersectionObserver(e => e[0].isIntersecting ? v.play().catch(()=>{}) : v.pause(), {threshold:.4}).observe(v));

/* ===== V3: GSAP, transizioni cinematografiche, interazioni ===== */
const G = window.gsap, hasG = !!G, ST = hasG && window.ScrollTrigger;
if (ST) G.registerPlugin(ScrollTrigger);
const anim = hasG && !reduce;

/* Intro del titolo + parallax del fondale col mouse */
if (anim){ G.from('#hero h1', {letterSpacing:'.28em', wordSpacing:'.4em', duration:4.5, ease:'expo.out', delay:.2});
  const qx = G.quickTo('#aurora','x',{duration:1.4}), qy = G.quickTo('#aurora','y',{duration:1.4});
  addEventListener('pointermove', e => { qx((e.clientX/innerWidth-.5)*-50); qy((e.clientY/innerHeight-.5)*-50); }); }

/* Bottoni magnetici + ripple + cursore che cresce */
document.querySelectorAll('#start,#play').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect();
  b.style.translate = `${(e.clientX-r.left-r.width/2)*.28}px ${(e.clientY-r.top-r.height/2)*.38}px`; });
  b.addEventListener('pointerleave', () => b.style.translate = '0 0'); });
document.addEventListener('click', e => { const b = e.target.closest('.btn'); if (!b) return; const r = b.getBoundingClientRect(), i = document.createElement('i');
  i.className = 'rip'; i.style.left = e.clientX-r.left+'px'; i.style.top = e.clientY-r.top+'px'; b.append(i); setTimeout(() => i.remove(), 800); });
document.addEventListener('pointerover', e => $('#cursor').classList.toggle('big', !!e.target.closest('button,figure')));

/* Start: sipario circolare che si apre dal pulsante */
$('#start').onclick = e => { const r = e.currentTarget.getBoundingClientRect(), x = r.left+r.width/2, y = r.top+r.height/2, c = $('#curtain');
  const go = () => { $('#hero').classList.add('gone'); $('#modal').hidden = false; };
  if (!anim) return go();
  G.timeline().set(c,{display:'block',opacity:1,clipPath:`circle(0px at ${x}px ${y}px)`})
    .to(c,{clipPath:`circle(150vmax at ${x}px ${y}px)`,duration:1.1,ease:'power3.inOut',onComplete:go})
    .to(c,{opacity:0,duration:.9,delay:.1}).set(c,{display:'none'}); };

/* Musica reattiva: l'aurora pulsa a tempo (solo su http/https, mai da file://) */
let analyser;
function setupAudio(){ if (analyser || !/^https?:/.test(location.protocol)) return;
  try { const ac = new (window.AudioContext || window.webkitAudioContext)(), src = ac.createMediaElementSource(audio);
    analyser = ac.createAnalyser(); analyser.fftSize = 64; src.connect(analyser); analyser.connect(ac.destination);
    const d = new Uint8Array(analyser.frequencyBinCount);
    (function loop(){ analyser.getByteFrequencyData(d); let a = 0; for (let i=0;i<8;i++) a += d[i];
      document.documentElement.style.setProperty('--beat', (a/2040).toFixed(3)); requestAnimationFrame(loop); })();
  } catch(_) {} }

/* Ingresso: barre cinema + entrata del countdown */
const __enter = enter;
enter = function(m){ __enter(m); if (m) setupAudio();
  if (anim){ G.timeline().set('.bar',{height:0}).to('.bar',{height:'14vh',duration:.8,ease:'power3.out'}).to('.bar',{height:0,duration:1.3,ease:'power3.inOut'},'+=.5');
    G.from('#count .kicker,#clock div',{y:50,opacity:0,filter:'blur(14px)',duration:1.8,stagger:.16,ease:'expo.out',delay:.5}); }
  initV3(); };

/* Scroll cinematografico */
let v3 = false;
function initV3(){ if (v3 || !ST) return; v3 = true;
  new MutationObserver(() => ST.refresh()).observe($('#main'), {attributes:true, attributeFilter:['class']});
  G.to('#progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.3}});
  document.querySelectorAll('h2').forEach(h => G.from(h,{y:60,opacity:0,filter:'blur(14px)',letterSpacing:'.14em',duration:1.7,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
  document.querySelectorAll('figure').forEach(f => G.fromTo(f,{clipPath:'inset(100% 0% 0% 0%)',opacity:0},{clipPath:'inset(0% 0% 0% 0%)',opacity:1,duration:1.5,ease:'expo.out',clearProps:'clipPath,opacity',scrollTrigger:{trigger:f,start:'top 93%'}}));
  const m = $('#manifesto'); m.innerHTML = m.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  G.fromTo('#manifesto .w',{opacity:.1},{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:'#manifesto',start:'top 80%',end:'bottom 40%',scrub:true}});
  document.querySelectorAll('.stats b').forEach(b => { const o = {v:0};
    G.to(o,{v:+b.dataset.n,duration:2.8,ease:'expo.out',scrollTrigger:{trigger:b,start:'top 90%'},onUpdate:() => b.textContent = Math.round(o.v).toLocaleString('it-IT')}); });
  G.from('.stats div',{y:60,opacity:0,stagger:.15,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'.stats',start:'top 88%'}});
  G.from('#paper',{y:90,scale:.94,opacity:0,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:'#paper',start:'top 92%'}});
  G.from('#last',{opacity:0,filter:'blur(16px)',duration:1.8,ease:'power2.out',scrollTrigger:{trigger:'#end',start:'top 75%'}});
  ST.refresh(); }

/* Lightbox con frecce, tastiera, swipe e contatore */
const photos = [...document.querySelectorAll('figure img')], lb = $('#lightbox'), lim = lb.querySelector('img'); let li = 0, sx = 0;
lb.insertAdjacentHTML('beforeend','<button class="nav prev" aria-label="Precedente">‹</button><button class="nav next" aria-label="Successiva">›</button><span class="cnt"></span>');
function show(n){ li = (n + photos.length) % photos.length; lim.src = photos[li].src; lb.hidden = false; lb.querySelector('.cnt').textContent = `${li+1} / ${photos.length}`;
  if (anim) G.fromTo(lim,{opacity:0,scale:.9},{opacity:1,scale:1,duration:.7,ease:'expo.out'}); }
photos.forEach((im,i) => { const f = im.closest('figure'); f.onclick = () => { if (!f.classList.contains('ph')) show(i); }; });
lb.querySelector('.prev').onclick = e => { e.stopPropagation(); show(li-1); };
lb.querySelector('.next').onclick = e => { e.stopPropagation(); show(li+1); };
addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'ArrowRight') show(li+1); if (e.key === 'ArrowLeft') show(li-1); });
lb.addEventListener('pointerdown', e => sx = e.clientX);
lb.addEventListener('pointerup', e => { const d = e.clientX - sx; if (Math.abs(d) > 60) show(li + (d < 0 ? 1 : -1)); });
lb.onclick = e => { if (Math.abs(e.clientX - sx) < 10) lb.hidden = true; };

/* Finale: onde attorno al cuore + fuochi morbidi */
$('#heart').insertAdjacentHTML('beforeend','<i class="ring"></i><i class="ring"></i><i class="ring"></i>');
$('#last').addEventListener('click', () => { document.body.classList.add('fin');
  setTimeout(() => setInterval(() => burst(Math.random()*W, Math.random()*H*.55, 38, Math.random() < .5), 2600), 9000); });
