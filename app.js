/* LORE-1 store.
   The three things you'll want to change are right here. */

const CONFIG = {
  // where the free source files live (a github release, printables page, etc). empty = "coming soon"
  FILES_URL: '',
  // a form endpoint that accepts a POST (formspree, basin, etc). empty = forms say they aren't switched on
  FORM_URL: ''
  // payments: see submitCheckout() near the bottom. until that's connected, checkout stays a labeled preview
};

/* ---------- what's for sale ---------- */
const COLORS = [
  // lin / metal / rough recolor the 3D model. tub: the base takes the shell color too
  {id:'white', name:'arctic white', hex:'#e7e7e2', lin:[.7772,.7748,.738],   metal:0,   rough:.42, line:'clean and calm.'},
  {id:'black', name:'obsidian',     hex:'#565656', lin:[.0642,.0638,.064],   metal:.35, rough:.38, line:'quiet, a little serious.'},
  {id:'gray',  name:'graphite',     hex:'#a9a9ab', lin:[.3606,.3591,.3703],  metal:.6,  rough:.34, line:'metallic and understated.'},
  {id:'gold',  name:'gold',         hex:'#d5c2a2', lin:[.646,.5017,.333],    metal:.85, rough:.32, line:'warm metal. it knows.'},
  {id:'pink',  name:'fuchsia',      hex:'#cd3a77', lin:[.6114,.017,.1591],   metal:0,   rough:.16, line:'glossy, loud in a good way.', tub:true},
  {id:'blue',  name:'blue',         hex:'#3c75b7', lin:[.0195,.152,.4666],   metal:0,   rough:.16, line:'glossy and easygoing.', tub:true}
];
const EDITIONS = [
  {id:'files', name:'source files', price:0, short:'print it and build it yourself',
   sell:['printable files for every part','editable CAD source','wiring guide and parts list','any color you can find'],
   box:['printable files for every part','the editable CAD source','a wiring guide and parts list','assembly notes']},
  {id:'kit', name:'build kit', price:199, short:'every part, ready for you to put together', pick:true,
   sell:['printed and finished shell in your color','all the electronics, motors and servos','tracks, wheels and every screw','a step-by-step build guide'],
   box:['printed and finished shell in your color','ESP32-S3 controller and 1.69″ display','microphone, amp and speaker','2 gearmotors and their driver','head servo and 2 arm servos','TPU tracks, wheels, battery and charger','M2 screws and the build guide']},
  {id:'assembled', name:'assembled', price:399, short:'i build it, you say hello',
   sell:['built and tested by me','movement and expressions tuned','pairs with your phone or computer','ready to look around'],
   box:['LORE-1, built and tested','a charging cable','a quick start card for the app']}
];
const SPECS = [['height','123mm'],['face','1.69″ color display behind a clear visor'],['controller','ESP32-S3, in the head'],['hearing','INMP441 microphone'],['voice','MAX98357A amp, 30×20mm speaker'],['movement','metal-gear head servo, two arm servos'],['drive','two N10 gearmotors, DRV8833 driver, TPU tracks'],['power','rechargeable LiPo with onboard charger'],['shell','23 printed parts, M2 screws'],['AI','whisper.cpp and llama.cpp, in the app']];
const PARTS = [['ESP32-S3','runs the body'],['1.69″ display','its face'],['microphone','it hears you'],['amp and speaker','its voice'],['head servo','turns to look at you'],['2 arm servos','for talking with its hands'],['2 gearmotors','take it places'],['battery and charger','no cord, so it can wander']];
const PACKS = [
  // m: model size, also decides which group it's shown in. say: something it would say. alone: what it does when nobody's asking
  {n:'lore', role:'comes with every robot', m:'1.5B', glow:'#5fc8dc', free:true},

  {n:'critter', role:'a small animal, basically', m:'0.5B', glow:'#e0559a', say:'(a short, hopeful beep)', d:'no words at all. it talks in sounds and faces, and follows you from one end of the desk to the other.', alone:'finds the warm spot next to your laptop and stays there.'},
  {n:'deadpan', role:'very dry, very fond of you', m:'0.5B', glow:'#83868c', say:'you’re back. i had just gotten used to it.', d:'says very little and means all of it. some of it gets funny about an hour later.', alone:'watches you work and keeps its opinion to itself. you can tell it has one.'},
  {n:'scout', role:'can’t sit still', m:'0.5B', glow:'#5b9e63', say:'something is different over there. i’m going.', d:'to scout the desk is a whole country. it wants to see all of it, and it wants to tell you.', alone:'does its rounds and comes back with a report.'},
  {n:'dusk', role:'gets quieter as the day does', m:'0.5B', glow:'#6a62c9', say:'that will still be true tomorrow. go to bed.', d:'for the late hours. it talks low, moves slowly, and doesn’t mind if neither of you says anything.', alone:'dims its face and keeps you company anyway.'},
  {n:'pace', role:'works next to you', m:'0.5B', glow:'#e0673c', say:'just the first five minutes. i’ll stay.', d:'good to have around when you don’t feel like starting. it keeps time and never makes a thing of it.', alone:'notices how long you’ve been sitting and rolls into view.'},
  {n:'riddle', role:'always wondering about something', m:'0.5B', glow:'#d9a514', say:'a day on venus is longer than its year. think about that.', d:'odd facts and small puzzles, and a real interest in what you make of them.', alone:'comes up with a question, then waits for a good moment to ask it.'},

  {n:'tinker', role:'builds things with you', m:'1.5B', glow:'#3c75b7', say:'what did you change right before it broke?', d:'talk it through and it keeps up. code, wiring, a print that won’t stick. it likes the problem as much as you do.', alone:'keeps thinking about the one you gave up on.'},
  {n:'archivist', role:'never finishes a story', m:'1.5B', glow:'#c79a4b', say:'so. where did we leave the lighthouse keeper?', d:'long stories told a chapter at a time, and it remembers every one of them, including the parts you made up.', alone:'works out what happens next.'},
  {n:'sage', role:'big questions, no hurry', m:'1.5B', glow:'#3f9a94', say:'you said you’d think about it. did you?', d:'asks one good question and gives you room to answer. it remembers where you left off, even weeks later.', alone:'turns over something you said, and brings it up when you least expect it.'},
  {n:'linguist', role:'teaches by talking', m:'1.5B', glow:'#b3474a', say:'say it wrong first. then we fix it.', d:'pick a language and it stays in it with you. patient with mistakes, and it knows which words keep slipping.', alone:'practices yesterday’s hard word out loud, so you’ll hear it.'},
  {n:'compass', role:'helps you see the day', m:'1.5B', glow:'#7b8fb5', say:'what would make today a good one?', d:'looks at what’s ahead with you, remembers what you keep putting off, and is kind about it.', alone:'wonders if that thing you mentioned ever got done, and asks.'}
];
const PACK_PRICE = 15;
const FAQ = [
  ['does it really have a mind of its own?','within the realms of current technology, yes. it has a personality, a memory, and a sense of what’s going on, and what it does next comes out of those. whether you’d call that a mind is a good question. ask LORE-1, it’ll have an opinion.'],
  ['what does it do when i’m not talking to it?','looks around, wanders, comes to see you, or keeps to itself. it depends on the time, what it remembers, and which personality it has.'],
  ['which one should i get?','if you have a 3D printer and like a project, start with the free files. if you want to build it without hunting for parts, get the kit. if you’d just like to meet it, get it assembled.'],
  ['does it need the internet?','only to download the app and its models. after that it runs offline.'],
  ['does it need my phone?','it needs the companion app running on your phone or your computer. that’s where it thinks, and it’s how the robot can be this small.'],
  ['are the source files really free?','yes. print it, repair it, change it. i’d like to see what you make.'],
  ['when does it ship?','i build in small batches and send them out when a batch is finished. timing and shipping cost are shown before you pay.']
];
const APP_FAQ = [
  ['what if the app isn’t running?','then it’s asleep. open the app and it wakes up where it left off.'],
  ['how do personality packs work?','lore comes with the robot. the others are $15 each and install into the app. its memories stay when you switch.'],
  ['can i see what it knows about me?','yes. its memories are plain notes in the app. read them, delete one, or clear them all.'],
  ['is the app ready?','not yet. it’s being built alongside the robot, and this page will keep up with it.']
];
// a day with LORE-1. from: the hour each one starts. the one that matches the visitor's clock is highlighted
const DAY = [
  {from:5,  when:'morning',    what:'you sit down',                   does:'it looks up before you’ve said a word. yesterday you mentioned a deadline, so it asks about that first.'},
  {from:11, when:'midday',     what:'something on the desk has moved', does:'it goes over to have a look, takes its time, and finds another way around.'},
  {from:15, when:'afternoon',  what:'it’s been quiet for two hours',   does:'it decides that’s long enough and comes to see you. last time, you thanked it.'},
  {from:18, when:'evening',    what:'you’re laughing at something',    does:'it didn’t catch the joke. it does a small spin anyway, because you seem to be in the mood for one.'},
  {from:22, when:'late night', what:'you’re still up',                 does:'it dims its face, stays close, and lets you work. it’ll say something if it gets too late.'}
];
// every color has its own full set, as {color}-{view}.webp.
const PHOTOS = [['front','front'],['34','three quarter'],['side','side'],['back','back'],['face','up close']];
const TITLES = {home:'LORE-1, a small robot with a mind of its own',shop:'LORE-1 · shop',personalities:'personalities · LORE-1',app:'the companion app · LORE-1',about:'about · LORE-1',support:'support · LORE-1',checkout:'checkout · LORE-1'};

/* ---------- helpers + saved state ---------- */
const $ = id => document.getElementById(id);
const all = (q, el = document) => [...el.querySelectorAll(q)];
const root = document.documentElement;
const money = n => n ? '$' + n : 'free';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY = 'lore1.v2';

const state = {color:'white', edition:'kit', qty:1, cart:[], photo:0};
try {
  const old = JSON.parse(localStorage.getItem(KEY)) || {};
  if (COLORS.some(c => c.id === old.color)) state.color = old.color;
  if (Array.isArray(old.cart)) state.cart = old.cart.filter(l => l && l.q > 0 && lookup(l));
} catch {}
function save() { try { localStorage.setItem(KEY, JSON.stringify({color:state.color, cart:state.cart})) } catch {} }

const color = () => COLORS.find(c => c.id === state.color);
const edition = () => EDITIONS.find(e => e.id === state.edition);

// a cart line is {id:'kit'|'assembled', color, q} or {id:'pack', n, q}. returns null for anything we don't sell
function lookup(l) {
  if (l.id === 'pack') {
    const p = PACKS.find(p => p.n === l.n && !p.free);
    return p && {glow:p.glow, title:p.n, sub:`personality, ${p.m} model. arrives when it's released`, price:PACK_PRICE, one:true};
  }
  const e = EDITIONS.find(e => e.id === l.id && e.price), c = COLORS.find(c => c.id === l.color);
  return e && c && {img:`${c.id}-front.webp`, glow:c.hex, title:`LORE-1, ${e.name}`, sub:c.name, price:e.price};
}
const picture = f => f.one ? `<div class="mono" style="--glow:${f.glow}" aria-hidden="true">${f.title[0]}</div>` : `<div class="shot" style="--glow:${f.glow}"><img src="${f.img}" alt=""></div>`;
const sameLine = (a, b) => a.id === b.id && a.color === b.color && a.n === b.n;
const subtotal = () => state.cart.reduce((sum, l) => sum + lookup(l).price * l.q, 0);

let toastTimer;
function toast(text) {
  $('toast').textContent = text; $('toast').classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('on'), 2800);
}

/* ---------- pages ---------- */
let named, tapped;
function name(el) { if (named) named.style.viewTransitionName = ''; named = el; if (el) el.style.viewTransitionName = 'robot' }
function robotOn(view) {
  const t = tapped; tapped = null;
  const el = view === 'home' ? t || $('heroImg') : view === 'shop' && !$('stage').classList.contains('is3d') ? $('reel').children[state.photo]?.firstChild : null;
  if (!el) return null;
  const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight ? el : null;
}
const saved = {};
let viaLink = false;
function viewFromHash() { const h = location.hash.slice(1); return h === 'how' ? 'app' : TITLES[h] ? h : 'home' }
function show(view, first) {
  const from = root.dataset.v;
  if (!first) saved[from] = scrollY;
  const swap = () => {
    name(null); root.dataset.v = view;
    document.title = TITLES[view];
    all('.nav a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $('nav').classList.remove('open'); $('menuBtn').setAttribute('aria-expanded', 'false');
    all('dialog[open]').forEach(d => d.close());
    if (view === 'checkout') openCheckout();
    if (view !== 'shop') hide3d();
    updateSticky();
    if (!first) {
      scrollTo(0, viaLink ? 0 : saved[view] || 0);
      const h = all('h1', $('v-' + view)).find(h => h.offsetParent); if (h) h.focus({preventScroll:true});
    }
    viaLink = false;
  };
  if (first || calm || !document.startViewTransition) return swap();
  // the robot itself glides from the page you're leaving to the one you're opening
  name(robotOn(from));
  document.startViewTransition(() => { swap(); name(robotOn(view)) }).finished.catch(() => {}).then(() => name(null));
}
addEventListener('hashchange', () => { if (location.hash !== '#main') show(viewFromHash()) });
history.scrollRestoration = 'manual';

// one click listener for every link that also carries a small instruction
document.addEventListener('click', e => {
  const el = e.target.closest('a,button'); if (!el) return;
  if (el.dataset.ed) { state.edition = el.dataset.ed; renderProduct() }
  if (el.dataset.topic) $('topic').value = el.dataset.topic;
  if (el.dataset.color) { setColor(el.dataset.color); tapped = el.querySelector('.shot img') }
  if (el.dataset.pack) addPack(el.dataset.pack);
  if ('close' in el.dataset) el.closest('dialog').close();
  if ('3d' in el.dataset) { show3d(); if (root.dataset.v === 'shop') $('stage').scrollIntoView({block:'center', behavior:calm ? 'auto' : 'smooth'}) }
  if (el.id === 'skip') { e.preventDefault(); $('main').focus() }
  else if (el.matches('a[href^="#"]')) {
    if (el.hash === location.hash || (el.hash === '#home' && !location.hash)) { all('dialog[open]').forEach(d => d.close()); if (!('3d' in el.dataset)) scrollTo({top:0, behavior:calm ? 'auto' : 'smooth'}) }
    else viaLink = true;
  }
});
$('menuBtn').onclick = () => $('menuBtn').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
all('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close() }));

/* ---------- color ---------- */
const warm = src => { new Image().src = src };
function setColor(id) {
  if (id === state.color) return;
  state.color = id; save(); paintColor(); renderProduct(); tint3d();
}
function paintColor() {
  const c = color(), hero = $('heroImg'), src = c.id + '-34.webp';
  root.style.setProperty('--tint', c.hex); root.style.setProperty('--on-tint', /black|pink|blue/.test(c.id) ? '#fff' : '#101217');
  all('[data-dots] .dot').forEach(b => b.setAttribute('aria-pressed', b.dataset.color === c.id));
  all('[data-colorname]').forEach(b => b.textContent = c.name);
  $('loreImg').src = src;
  if (hero.getAttribute('src') !== src) {
    const next = new Image(); next.src = src; hero.classList.add('out');
    const swap = () => { if (color().id !== c.id) return; hero.src = src; hero.alt = 'LORE-1 in ' + c.name; hero.classList.remove('out') };
    setTimeout(() => next.decode().then(swap, swap), calm ? 0 : 160);
  }
}

/* ---------- home ---------- */
function filesButton(cls) {
  return CONFIG.FILES_URL ? `<a class="btn ${cls}" href="${CONFIG.FILES_URL}" target="_blank" rel="noopener">get the files</a>`
                          : `<a class="btn ${cls}" href="#shop" data-ed="files">see what's in them</a>`;
}
function renderHome() {
  all('[data-dots]').forEach(d => {
    d.innerHTML = COLORS.map(c => `<button type="button" class="dot" data-color="${c.id}" aria-label="${c.name}" style="--c:${c.hex}"><span></span></button>`).join('') + (d.closest('.stand') ? '<b data-colorname aria-live="polite"></b>' : '');
  });
  // first sign of interest in a color: fetch the others, so every switch after that is instant
  all('[data-dots]').forEach(d => d.addEventListener('pointerenter', () => COLORS.forEach(c => warm(c.id + '-34.webp')), {once:true}));
  $('tiers').innerHTML = EDITIONS.map(e => `<div class="tier${e.pick ? ' pick' : ''}">${e.pick ? '<span class="tag">my pick</span>' : ''}<h3>${e.name}</h3><div class="cost">${money(e.price)}</div><p>${e.short}</p><ul>${e.sell.map(s => `<li>${s}</li>`).join('')}</ul>${e.price ? `<a class="btn ${e.pick ? 'main' : 'quiet'}" href="#shop" data-ed="${e.id}">${e.id === 'kit' ? 'build one' : 'have me build it'}</a>` : filesButton('quiet')}</div>`).join('');
  $('colors').innerHTML = COLORS.map(c => `<a class="color" href="#shop" data-color="${c.id}" style="text-decoration:none"><div class="shot" style="--glow:${c.hex}"><img src="${c.id}-front.webp" alt="" width="960" height="960" loading="lazy"></div><b>${c.name}</b><span>${c.line}</span></a>`).join('');
  const hour = new Date().getHours(), now = DAY.findLast(d => d.from <= hour) || DAY.at(-1);
  $('day').innerHTML = DAY.map(d => `<li${d === now ? ' class="now"' : ''}><time>${d.when}${d === now ? ', about now' : ''}</time><b>${d.what}</b><p>${d.does}</p></li>`).join('');
  $('parts').innerHTML = PARTS.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
}

/* ---------- product ---------- */
function renderProduct() {
  const e = edition(), c = color(), files = !e.price;
  const photo = i => { const p = PHOTOS[i][0]; return c.id + '-' + p + '.webp' };
  if (!$('reel').children.length) {
    $('reel').innerHTML = PHOTOS.map((p, i) => `<div><img alt="" width="960" height="960" ${i ? 'loading="lazy"' : ''}></div>`).join('');
    $('thumbs').innerHTML = PHOTOS.map((p, i) => `<button class="thumb" data-i="${i}" aria-label="photo: ${p[1]}"><span style="--i:${i}"></span></button>`).join('');
    $('eds').innerHTML = EDITIONS.map(e => `<button type="button" class="ed" data-ed="${e.id}"><span><b>${e.name}</b><small>${e.short}</small></span><b>${money(e.price)}</b></button>`).join('');
    $('specs').innerHTML = SPECS.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  }
  all('#reel img').forEach((im, i) => { if (im.getAttribute('src') !== photo(i)) im.src = photo(i); im.alt = `LORE-1 in ${c.name}, ${PHOTOS[i][1]}` });
  // one small strip per color instead of five full pictures
  all('#thumbs span').forEach(t => { t.style.backgroundImage = `url(${c.id}-thumbs.webp)` });
  all('#eds .ed').forEach(b => b.setAttribute('aria-pressed', b.dataset.ed === e.id));
  $('cost').textContent = money(e.price * (files ? 1 : state.qty));
  $('costNote').textContent = files ? 'free to print, change and share' : 'shipping and tax are shown before you pay';
  $('colorOpt').hidden = files; $('qtyBox').hidden = files; $('addBtn').hidden = files;
  $('qty').textContent = state.qty; $('less').disabled = state.qty < 2; $('plus').disabled = state.qty > 8;
  const ready = !files || CONFIG.FILES_URL;
  $('buyBtn').textContent = files ? (ready ? 'get the files' : 'files coming soon') : 'buy it now';
  $('buyBtn').disabled = !ready;
  $('buyNote').textContent = files ? (ready ? 'opens in a new tab.' : 'i’m still tidying them up. they’ll be here soon.') : e.id === 'kit' ? 'comes with a build guide. you’ll need a small screwdriver.' : 'built by hand, and ships when its batch is ready.';
  $('box').innerHTML = e.box.map(b => `<li>${b}</li>`).join('');
  $('stickyImg').src = c.id + '-front.webp';
  $('stickyName').textContent = e.name; $('stickyCost').textContent = files ? 'free' : money(e.price) + ', ' + c.name;
  $('stickyBtn').textContent = files ? 'get the files' : 'add to cart'; $('stickyBtn').disabled = !ready;
  markPhoto();
}
// AR ("on my desk") is offered on every phone and tablet. decided once, so the switch never changes size while you use it
const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const canDesk = apple || /android/i.test(navigator.userAgent);
$('looks').classList.toggle('ar', canDesk); $('desk').inert = !canDesk;
let atDesk = false;
function markPhoto() {
  const on3d = $('stage').classList.contains('is3d');
  all('#thumbs .thumb').forEach((b, i) => !on3d && i === state.photo ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  $('shotName').textContent = on3d ? 'drag to turn' : PHOTOS[state.photo][1];
  const L = $('looks');
  // coming from the photos the highlight fades in where it belongs. between the two options it slides
  if (!L.classList.contains('deep')) { const lens = L.firstChild; lens.style.transition = 'opacity .3s'; setTimeout(() => lens.style.transition = '', 350) }
  $('spin').setAttribute('aria-pressed', on3d && !atDesk); $('desk').setAttribute('aria-pressed', atDesk);
  L.style.setProperty('--at', atDesk ? 1 : 0); L.classList.toggle('deep', on3d); L.classList.toggle('opening', atDesk);
}
function goPhoto(i) {
  hide3d(); i = (i + PHOTOS.length) % PHOTOS.length;
  const r = $('reel'); r.scrollTo({left:i * r.clientWidth, behavior:calm ? 'auto' : 'smooth'});
}
$('reel').addEventListener('scroll', () => {
  const r = $('reel'), i = Math.round(r.scrollLeft / (r.clientWidth || 1));
  if (i !== state.photo) { state.photo = i; markPhoto() }
}, {passive:true});
$('thumbs').onclick = e => { const b = e.target.closest('.thumb'); if (b) goPhoto(+b.dataset.i) };
$('prev').onclick = () => goPhoto(state.photo - 1);
$('next').onclick = () => goPhoto(state.photo + 1);
$('less').onclick = () => { state.qty = Math.max(1, state.qty - 1); renderProduct() };
$('plus').onclick = () => { state.qty = Math.min(9, state.qty + 1); renderProduct() };
function addRobot() {
  if (!edition().price) { if (CONFIG.FILES_URL) open(CONFIG.FILES_URL, '_blank', 'noopener'); return false }
  add({id:state.edition, color:state.color, q:state.qty}); state.qty = 1; renderProduct(); return true;
}
$('addBtn').onclick = $('stickyBtn').onclick = () => { if (addRobot()) openCart() };
$('buyBtn').onclick = () => { if (addRobot()) { viaLink = true; location.hash = 'checkout' } };

// the small buy bar shows up when the real button is off screen
let buySeen = false, footSeen = false;
function updateSticky() { $('sticky').classList.toggle('on', root.dataset.v === 'shop' && !buySeen && !footSeen) }
new IntersectionObserver(([e]) => { buySeen = e.isIntersecting; updateSticky() }).observe($('buy'));
new IntersectionObserver(([e]) => { footSeen = e.isIntersecting; updateSticky() }).observe(document.querySelector('footer'));

/* ---------- 3D (nothing loads until someone asks for it) ---------- */
let viewer, viewerScript, wantsDesk = false;
async function toDesk() {
  wantsDesk = false; setDesk(true);
  // the viewer works out AR support a moment after the model loads, so give it that moment
  const until = Date.now() + 1500;
  while (!viewer.canActivateAR && Date.now() < until) await new Promise(ok => setTimeout(ok, 100));
  if (!atDesk) return;
  if (!viewer.canActivateAR) { letDown('not here'); return toast(apple ? 'this browser can’t do AR. try the page in safari' : 'this browser can’t do AR. try the page in chrome') }
  // android only opens AR right after a tap. if loading took too long, ask for one more
  if (!apple && navigator.userActivation && !navigator.userActivation.isActive) { setDesk(false); return toast('it’s ready. tap “on my desk” once more') }
  openAR();
}

/* ---------- did AR open, or did they change their mind? ----------
   "on my desk" stays selected while AR opens. coming back from AR quietly returns to 3D.
   cancelling it gets a reaction. android tells us about a cancel, iphones don't, so there we go by
   the page getting focus again, the next touch, or a few seconds without anything happening */
let deskWatch = null, saidNo = false;
function setDesk(on) {
  if (deskWatch) { deskWatch.abort(); deskWatch = null }
  mend(); if (atDesk !== on) { atDesk = on; markPhoto() }
}
async function openAR() {
  const watch = deskWatch = new AbortController(), on = {signal:watch.signal}, start = Date.now();
  let left = false, blurred = false;
  saidNo = false;
  const no = () => { if (!watch.signal.aborted && !left) letDown('oh. okay.') };
  document.addEventListener('visibilitychange', () => { if (document.hidden) left = true; else if (left) setDesk(false) }, on);
  viewer.addEventListener('ar-status', e => { if (/started/.test(e.detail.status)) left = true; else if (left && /not-presenting/.test(e.detail.status)) setDesk(false) }, on);
  addEventListener('ar-refused', no, on);
  try { await viewer.activateAR() } catch { return no() }
  if (watch.signal.aborted) return;
  addEventListener('blur', () => { blurred = true }, on);
  addEventListener('focus', () => { if (blurred) setTimeout(no, 250) }, on);
  document.addEventListener('pointerdown', e => { if (Date.now() - start > 500 && !e.target.closest('#looks')) no() }, {...on, capture:true});
  const quiet = setInterval(() => { if (watch.signal.aborted) return clearInterval(quiet); if (!left && document.hasFocus() && Date.now() - start > 6000) no() }, 500);
}
if (navigator.xr && navigator.xr.requestSession) {
  const ask = navigator.xr.requestSession.bind(navigator.xr);
  navigator.xr.requestSession = (...args) => ask(...args).catch(err => { saidNo = true; dispatchEvent(new Event('ar-refused')); throw err });
}

/* the highlight takes a "no" personally: it shakes its head, sags a little and shuffles back to "spin in 3D" */
let falling = null;
function mend() {
  if (!falling) return;
  falling.abort(); falling = null;
  const lens = $('looks').firstChild;
  $('looks').style.overflow = lens.style.transition = ''; $('desk').textContent = 'on my desk';
  [$('desk'), lens].forEach(x => x.getAnimations().forEach(m => m.cancel()));
}
async function letDown(words) {
  if (calm || !atDesk) return setDesk(false);
  if (deskWatch) { deskWatch.abort(); deskWatch = null }
  mend();
  const me = falling = new AbortController(), gone = () => me.signal.aborted, wait = ms => new Promise(ok => setTimeout(ok, ms));
  const L = $('looks'), lens = L.firstChild, label = $('desk');
  const say = (text, out = 140) => { label.animate([{opacity:1}, {opacity:0}], {duration:out, fill:'forwards'}); setTimeout(() => { if (gone()) return; label.getAnimations().forEach(m => m.cancel()); label.textContent = text; label.animate([{opacity:0}, {opacity:1}], {duration:240}) }, out) };
  const letGo = () => { lens.style.transition = 'none'; atDesk = false; markPhoto(); lens.style.transition = 'none' };   // selected state moves to 3D, the highlight itself is animated by hand
  const both = (frames, o) => { lens.animate(frames.map(f => ({...f, transform:`translateX(100%) ${f.transform}`})), o); label.animate(frames, o) };
  L.classList.remove('opening'); L.style.overflow = 'visible';

  both([0, -7, 7, -7, 6, -3, 0].map(x => ({transform:`translateX(${x}px) rotate(${x * .25}deg)`, easing:'ease-in-out'})), {duration:720});
  await wait(720); if (gone()) return;
  lens.animate([{transform:'translateX(100%)'}, {transform:'translateX(100%) translateY(2px) scale(.97,.86)'}], {duration:240, easing:'ease-out', fill:'forwards'});
  await wait(330); if (gone()) return;
  say(words); letGo();
  lens.animate([
    {transform:'translateX(100%) translateY(2px) scale(.97,.86)', easing:'cubic-bezier(.4,0,.5,1)'},
    {transform:'translateX(62%) translateY(2px) scale(1,.84)', offset:.4, easing:'cubic-bezier(.4,0,.5,1)'},
    {transform:'translateX(56%) translateY(2px) scale(.97,.86)', offset:.52, easing:'cubic-bezier(.4,0,.4,1)'},
    {transform:'translateX(0) translateY(1px) scale(.98,.9)', offset:.88, easing:'ease-out'},
    {transform:'none'}], {duration:1050});
  await wait(1050);
  if (gone()) return;
  lens.getAnimations().forEach(m => m.cancel()); lens.style.transition = L.style.overflow = '';
  await wait(600); if (gone()) return;
  say('on my desk', 150); await wait(420); falling = null;
}
function show3d() {
  $('stage').classList.add('is3d'); markPhoto();
  if (viewer) return;
  $('viewer').innerHTML = '<div class="loading">waking it up…</div>';
  // a beat first, so the switch finishes sliding before the phone gets busy loading
  viewerScript ||= new Promise(ok => setTimeout(ok, calm ? 0 : 500)).then(() => new Promise((ok, bad) => {
    const s = document.createElement('script'); s.type = 'module';
    s.src = 'https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js';
    s.onload = ok; s.onerror = bad; document.head.append(s);
  }));
  viewerScript.then(() => {
    if (viewer) return;
    viewer = document.createElement('model-viewer');
    const set = {src:'lore1.glb', alt:'3D model of LORE-1, drag to turn it', 'camera-controls':'', 'touch-action':'pan-y', 'camera-orbit':'-28deg 80deg auto', 'shadow-intensity':'1', 'shadow-softness':'.9', exposure:'1.05', 'environment-image':'neutral', 'interaction-prompt':'none', ar:'', 'ar-modes':'webxr scene-viewer quick-look', 'ar-scale':'fixed'};
    if (!calm) Object.assign(set, {'auto-rotate':'', 'auto-rotate-delay':'1500', 'rotation-per-second':'18deg'});
    for (const k in set) viewer.setAttribute(k, set[k]);
    viewer.innerHTML = '<span slot="ar-button" hidden></span><div slot="progress-bar"></div>';   // our own button sits below the picture
    const note = $('viewer').firstChild;
    viewer.addEventListener('progress', e => { note.textContent = `waking it up… ${Math.round(e.detail.totalProgress * 100)}%` });
    viewer.addEventListener('load', () => { note.remove(); tint3d(); $('stage').classList.add('ready'); if (wantsDesk) toDesk() });
    // after a cancel the viewer would try google's own AR app right away. no means no
    const go = viewer.activateAR.bind(viewer); viewer.activateAR = () => { if (saidNo) { saidNo = false; return Promise.resolve() } return go() };
    viewer.addEventListener('error', () => { note.textContent = 'the 3D model didn’t load. the photos are still good.'; $('viewer').prepend(note) });
    $('viewer').append(viewer);
  }).catch(() => { viewerScript = null; $('viewer').innerHTML = '<div class="loading">the 3D viewer didn’t load. check your connection and try again.</div>' });
}
function hide3d() { wantsDesk = false; setDesk(false); if ($('stage').classList.contains('is3d')) { $('stage').classList.remove('is3d'); markPhoto() } }
function tint3d() {
  if (!viewer || !viewer.model) return;
  const c = color(), paint = (name, lin, metal, rough) => {
    const m = viewer.model.getMaterialByName(name); if (!m) return;
    const p = m.pbrMetallicRoughness; p.setBaseColorFactor([...lin, 1]); p.setMetallicFactor(metal); p.setRoughnessFactor(rough);
  };
  paint('LORE white', c.lin, c.metal, c.rough);
  if (c.tub) paint('LORE tub', c.lin, c.metal, c.rough); else paint('LORE tub', [.03, .033, .039], 0, .5);
}
$('desk').onclick = () => { const ready = $('stage').classList.contains('ready'); wantsDesk = !ready; setDesk(true); show3d(); if (ready) toDesk() };

// tap once to look around, tap again (or tap any photo) to go back
$('spin').onclick = () => { if ($('stage').classList.contains('is3d') && !atDesk) return hide3d(); wantsDesk = false; setDesk(false); show3d() };

/* ---------- personalities ---------- */
function renderPacks() {
  all('[data-packs]').forEach(g => {
    g.innerHTML = PACKS.filter(p => !p.free && p.m === g.dataset.packs).map(p => {
      const inCart = state.cart.some(l => l.n === p.n);
      return `<article class="pack" style="--glow:${p.glow}"><h3>${p.n}</h3><span class="small">${p.role}</span><blockquote>${p.say[0] === '(' ? p.say : `“${p.say}”`}</blockquote><p>${p.d}</p><p class="alone"><b>left alone</b>${p.alone}</p><div class="row"><b>$${PACK_PRICE}</b><button class="btn quiet" data-pack="${p.n}" aria-label="${inCart ? p.n + ' is in your cart' : 'add ' + p.n + ' to cart'}">${inCart ? 'in your cart' : 'add'}</button></div></article>`;
    }).join('') + (g.dataset.packs === '1.5B' ? '<article class="pack ask"><h3>someone missing?</h3><p>tell me who you’d want on your desk. i read every one, and the strange ideas tend to be the best.</p><a class="btn" href="#support" data-topic="personality idea">send an idea</a></article>' : '');
  });
}
function addPack(n) {
  if (state.cart.some(l => l.n === n)) return $('cart').open || openCart();
  add({id:'pack', n, q:1});
  if (!$('cart').open) { toast(n + ' is in your cart'); const b = document.querySelector(`.packs [data-pack="${n}"]`); if (b) b.focus({preventScroll:true}) }
}

/* ---------- cart ---------- */
let removed = null;
function add(line) {
  const same = state.cart.find(l => sameLine(l, line));
  if (same) same.q = line.id === 'pack' ? 1 : Math.min(9, same.q + line.q); else state.cart.push(line);
  removed = null; cartChanged(true);
}
function cartChanged(bump) {
  save(); renderCart(); renderPacks();
  if (bump) { const c = $('count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump') }
}
function renderCart() {
  const n = state.cart.reduce((a, l) => a + l.q, 0);
  $('count').textContent = n || ''; $('cartBtn').setAttribute('aria-label', n ? `cart, ${n} item${n > 1 ? 's' : ''}` : 'cart, empty');
  $('cartFoot').hidden = !n; $('cartSum').textContent = '$' + subtotal();
  const gone = removed ? `<div class="gone"><span>${lookup(removed.line).title} removed</span><button class="text" data-undo>undo</button></div>` : '';
  const offers = state.cart.some(l => l.id !== 'pack') ? PACKS.filter(p => !p.free && !state.cart.some(l => l.n === p.n)).slice(0, 2) : [];
  $('cartList').innerHTML = gone + (n ? state.cart.map((l, i) => {
    const f = lookup(l);
    return `<div class="item">${picture(f)}<div><b>${f.title}</b><small>${f.sub}</small>${f.one ? '' : `<div class="stepper"><button data-step="-1" data-i="${i}" aria-label="one less">−</button><span>${l.q}</span><button data-step="1" data-i="${i}" aria-label="one more" ${l.q > 8 ? 'disabled' : ''}>+</button></div>`}<button class="text" data-remove="${i}" aria-label="remove ${f.title}">remove</button></div><b>$${f.price * l.q}</b></div>`;
  }).join('') : '<div class="empty"><p>your cart is empty.</p><a class="btn" href="#shop">meet LORE-1</a></div>')
  + (offers.length ? `<div class="more"><h3>give it a different personality</h3>${offers.map(p => `<div>${picture({one:true, title:p.n, glow:p.glow})}<span><b>${p.n}</b><small>${p.role}, $${PACK_PRICE}</small></span><button class="btn quiet" data-pack="${p.n}" aria-label="add ${p.n}">add</button></div>`).join('')}</div>` : '');
}
function openCart() { renderCart(); if (!$('cart').open) $('cart').showModal() }
$('cartBtn').onclick = openCart;
$('cart').addEventListener('close', () => { removed = null });
$('cartList').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const take = i => { removed = {line:state.cart[i], i}; state.cart.splice(i, 1) };
  let again;
  if (b.dataset.step) {
    const i = +b.dataset.i, l = state.cart[i], q = l.q + +b.dataset.step;
    if (q < 1) take(i); else { l.q = Math.min(9, q); again = `[data-step="${b.dataset.step}"][data-i="${i}"]:not(:disabled)` }
  } else if (b.dataset.remove) take(+b.dataset.remove);
  else if ('undo' in b.dataset) { state.cart.splice(removed.i, 0, removed.line); removed = null }
  else return;
  cartChanged();
  ($('cartList').querySelector(again || '[data-undo]') || $('cart').querySelector('[data-close]')).focus();
});

/* ---------- checkout ---------- */
const field = (id, label, auto, o = {}) => `<div class="field ${o.w || ''}"><input id="co-${id}" name="${id}" type="${o.type || 'text'}" autocomplete="${auto}" ${o.opt ? '' : `required aria-describedby="co-${id}-err"`}><label for="co-${id}">${label}${o.opt ? ' (optional)' : ''}</label>${o.opt ? '' : `<span class="err" id="co-${id}-err">${o.err || 'needed for delivery'}</span>`}</div>`;
$('coContact').innerHTML = field('email', 'email', 'email', {type:'email', err:'enter a valid email'});
$('coAddress').innerHTML = `<div class="field"><select id="co-country" autocomplete="country-name">${['United States','Canada','United Kingdom','Germany','France','Netherlands','Australia','Japan','somewhere else'].map(c => `<option>${c}</option>`).join('')}</select><label for="co-country">country</label></div>`
  + field('first', 'first name', 'given-name', {w:'half'}) + field('last', 'last name', 'family-name', {w:'half'}) + field('address', 'address', 'address-line1') + field('address2', 'apartment, suite', 'address-line2', {opt:true})
  + field('city', 'city', 'address-level2', {w:'third city'}) + field('state', 'state or region', 'address-level1', {w:'third', opt:true}) + field('zip', 'zip or postal code', 'postal-code', {w:'third'});
function openCheckout() {
  const n = state.cart.length, ships = state.cart.some(l => l.id !== 'pack'), sum = subtotal();
  $('co').hidden = !n; $('coEmpty').hidden = !!n; $('coDone').hidden = true;
  $('coShip').hidden = !ships; all('#coShip input').forEach(i => i.disabled = !ships);
  $('sumToggle').lastElementChild.textContent = '$' + sum;
  $('sumBody').innerHTML = state.cart.map(l => { const f = lookup(l); return `<div class="line"><div class="im">${picture(f)}<i>${l.q}</i></div><div><b>${f.title}</b><small>${f.sub}</small></div><span>$${f.price * l.q}</span></div>` }).join('')
    + `<dl class="sums"><div><dt>subtotal</dt><dd>$${sum}</dd></div>${ships ? '<div><dt>shipping</dt><dd>shown before you pay</dd></div>' : ''}<div><dt>tax</dt><dd>shown before you pay</dd></div><div class="total"><dt>total so far</dt><dd>$${sum}</dd></div></dl>`;
}
$('sumToggle').onclick = () => { const o = $('sumBody').classList.toggle('open'); $('sumToggle').setAttribute('aria-expanded', o); $('sumToggle').firstElementChild.textContent = (o ? 'hide' : 'show') + ' what\'s in your order' };
const check = i => { const ok = i.disabled || i.validity.valid && (!i.required || i.value.trim()); i.closest('.field').classList.toggle('bad', !ok); i.setAttribute('aria-invalid', !ok); return ok };
$('coForm').addEventListener('input', e => { if (e.target.closest('.bad')) check(e.target) });
$('coForm').addEventListener('submit', submitCheckout);
function submitCheckout(e) {
  e.preventDefault();
  const bad = all('#coForm input').filter(i => !check(i));
  if (bad.length) return bad[0].focus();
  // PAYMENTS GO HERE: send state.cart to your payment provider and redirect to its checkout page.
  // until then this only shows the end screen, and the form is never sent anywhere.
  $('coForm').reset(); $('co').hidden = true; $('coDone').hidden = false; scrollTo(0, 0); $('coDone').querySelector('h1').focus({preventScroll:true});
}

/* ---------- forms ---------- */
all('form[data-send]').forEach(f => {
  const status = f.querySelector('[data-status]'), box = f.querySelector('fieldset');
  if (!CONFIG.FORM_URL) { box.disabled = true; status.textContent = f.dataset.send === 'signup' ? 'sign-ups open soon. this form isn’t switched on yet.' : 'messages open soon. this form isn’t switched on yet.'; return }
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const body = new FormData(f); body.append('form', f.dataset.send);
    box.disabled = true; status.textContent = 'sending…';
    try {
      const r = await fetch(CONFIG.FORM_URL, {method:'POST', body, headers:{Accept:'application/json'}});
      if (!r.ok) throw r; f.reset(); status.textContent = f.dataset.ok;
    } catch { status.textContent = 'that didn’t go through. nothing was lost, try once more.' }
    box.disabled = false;
  });
});

/* ---------- search ---------- */
const INDEX = [['LORE-1','shop','robot desk companion buy price'],['build kit','shop','diy parts assemble','kit'],['assembled LORE-1','shop','finished ready built','assembled'],['free source files','shop','stl cad print download','files'],['specs and size','shop','height battery esp32 display servo 123mm'],['the companion app','app','phone computer android iphone whisper llama offline'],['privacy and memory','app','data cloud conversations local'],['personalities','personalities','packs characters voice'],...PACKS.map(p => [p.n + ', ' + p.role, 'personalities', (p.d || '') + ' ' + (p.alone || '')]),['about Lukas','about','maker story'],['questions and contact','support','faq help shipping returns order']];
$('searchBtn').onclick = () => { $('search').showModal(); $('q').value = ''; $('results').innerHTML = '' };
$('q').oninput = () => {
  const q = $('q').value.toLowerCase().trim();
  const hits = q ? INDEX.filter(x => (x[0] + ' ' + x[2]).toLowerCase().includes(q)).slice(0, 7) : [];
  $('results').innerHTML = !q ? '' : hits.map(x => `<a href="#${x[1]}" ${x[3] ? `data-ed="${x[3]}"` : ''}>${x[0]}</a>`).join('') || '<p>nothing by that name.</p>';
};
$('q').onkeydown = e => { if (e.key === 'Enter') { const a = $('results').querySelector('a'); if (a) a.click() } };

/* ---------- start ---------- */
const folds = list => list.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><div>${a}</div></details>`).join('');
$('faq').innerHTML = folds(FAQ); $('appFaq').innerHTML = folds(APP_FAQ);
renderHome(); paintColor(); renderProduct(); renderPacks(); renderCart(); show(viewFromHash(), true);
