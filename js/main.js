/* ==========================================================
   LUMINA FLAME CANDLES — interactions
   ========================================================== */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const CEO_PHONE = '905524530668';
const IMG = 'assets/images/';

/* ---------- Collection data ---------- */
const PRODUCTS = [
  {
    id: 'blaze', n: '01', name: 'Lumina Blaze', edition: 'Soy Wax', series: 'The Blaze Signature',
    notes: 'Sandalwood & Amber', vessel: 'Mat siyah cam kavanoz · altın kapak · elmas tutamak',
    img: IMG + 'products/blaze-lid.jpg', alt: IMG + 'products/blaze.jpg', stage: IMG + 'products/blaze.jpg',
    color: '#C08A5E', glow: 'rgba(212,140,55,.18)',
    pyramid: [['Üst Notalar', 'Siyah biber · Bergamot'], ['Kalp Notaları', 'Sandal ağacı · Sedir'], ['Dip Notalar', 'Kehribar · Vanilya · Misk']],
    sound: 'Derin ve dolgun bir şömine tınısı. Kalın kütüklerin ağır, aralıklı çıtırtısı; lobi ve lounge için sıcak bir karşılama.',
    profile: { rumble: .55, cut: 260, hiss: .018, rate: 7, gain: .5, bright: [900, 3800], pop: .12, cluster: .22, tone: 108 }
  },
  {
    id: 'ates', n: '02', name: 'Ateş Amber', edition: 'Scented Edition', series: 'The Amber Edition',
    notes: 'Spiced Amber & Cinnamon', vessel: 'Kehribar rengi cam kavanoz · altın kapak · elmas tutamak',
    img: IMG + 'products/ates-amber-lid.jpg', alt: IMG + 'products/ates-amber.jpg', stage: IMG + 'products/ates-amber.jpg',
    color: '#D99A55', glow: 'rgba(225,120,40,.22)',
    pyramid: [['Üst Notalar', 'Tarçın kabuğu · Portakal kabuğu'], ['Kalp Notaları', 'Karanfil · Muskat'], ['Dip Notalar', 'Kehribar reçinesi · Tonka · Benzoin']],
    sound: 'Canlı, baharatlı ve hareketli. Kuru odunun sık ve parlak patlamaları; kış salonları ve barlar için.',
    profile: { rumble: .5, cut: 300, hiss: .02, rate: 9, gain: .55, bright: [1200, 5200], pop: .1, cluster: .3, tone: 96 }
  },
  {
    id: 'luna', n: '03', name: 'Luna Candle', edition: 'Premium Blend', series: 'The Luna Blend',
    notes: 'Lavender & Jasmine', vessel: 'Gece mavisi cam kavanoz · çift fitil · altın kapak',
    img: IMG + 'products/luna-lid.jpg', alt: IMG + 'products/luna.jpg', stage: IMG + 'products/luna.jpg',
    color: '#7D93D6', glow: 'rgba(80,110,210,.22)',
    pyramid: [['Üst Notalar', 'Fransız lavantası'], ['Kalp Notaları', 'Yasemin sambac · Neroli'], ['Dip Notalar', 'Beyaz misk · Kaşmir ağacı']],
    sound: 'Yumuşak ve seyrek. Sakin bir gecenin son közleri; VIP süitlerde turndown ritüeli için.',
    profile: { rumble: .38, cut: 220, hiss: .012, rate: 4.5, gain: .34, bright: [700, 2800], pop: .05, cluster: .12, tone: 128 }
  },
  {
    id: 'ignite', n: '04', name: 'Lumina Ignite', edition: 'Essential Oil', series: 'The Ignite Collection',
    notes: 'Eucalyptus & Mint', vessel: 'Buzlu beyaz cam kavanoz · çift fitil · altın kapak',
    img: IMG + 'products/ignite-lid.jpg', alt: IMG + 'products/ignite.jpg', stage: IMG + 'products/ignite.jpg',
    color: '#C9CED6', glow: 'rgba(170,215,205,.16)',
    pyramid: [['Üst Notalar', 'Okaliptüs · Nane'], ['Kalp Notaları', 'Biberiye · Çay ağacı'], ['Dip Notalar', 'Vetiver · Sedir']],
    sound: 'Berrak ve ferah. İnce, kristal netliğinde çıtırtılar; spa ve sabah ritüelleri için.',
    profile: { rumble: .4, cut: 340, hiss: .026, rate: 8, gain: .45, bright: [2000, 6500], pop: .06, cluster: .25, tone: 144 },
    wide: true
  },
  {
    id: 'simple', n: '05', name: 'Lumina Simple', edition: 'Natural Rattan Edition', series: 'Spa & Resort Concept',
    notes: 'White Tea', vessel: 'Doğal hasır örgülü silindir kaplama · şeffaf cam',
    img: IMG + 'lumina-simple-white-tea.jpg', alt: null, stage: IMG + 'lumina-simple-white-tea.jpg',
    color: '#C7A16B', glow: 'rgba(200,170,110,.18)', badge: 'Spa & Resort',
    pyramid: [['Üst Notalar', 'Beyaz çay'], ['Kalp Notaları', 'Yeşil yaprak · Lotus'], ['Dip Notalar', 'Yumuşak misk · Bambu']],
    sound: 'Hafif ve havadar. Açık bir terasta, uzaktan gelen huzurlu bir ateş; resort ve spa alanları için.',
    profile: { rumble: .32, cut: 240, hiss: .014, rate: 5, gain: .36, bright: [1000, 3600], pop: .04, cluster: .15, tone: 120 },
    wide: true
  }
];
const KIT = { id: 'kit', name: 'Keşif Kiti', series: 'Beş imza koleksiyonun deneyim seti' };
const byId = id => id === 'kit' ? KIT : PRODUCTS.find(p => p.id === id);

/* ---------- Safe storage ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- Toast ---------- */
const toastEl = $('#toast'); let toastT;
function toast(msg) {
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- Preloader ---------- */
let readyDone = false;
function ready() {
  if (readyDone) return; readyDone = true;
  $('.preloader').classList.add('out');
  document.body.classList.remove('is-loading');
  document.body.classList.add('ready');
}
const t0 = performance.now();
window.addEventListener('load', () => setTimeout(ready, Math.max(0, 1900 - (performance.now() - t0))));
setTimeout(ready, 3500);
if (reduceMotion) setTimeout(ready, 300);

/* ---------- Render collection ---------- */
const productsEl = $('#products');
productsEl.innerHTML = PRODUCTS.map(p => `
  <article class="product${p.wide ? ' wide' : ''} reveal" style="--pc:${p.color}" data-id="${p.id}">
    <div class="p-media">
      <span class="p-idx">N° ${p.n}</span>
      ${p.badge ? `<span class="p-badge">${p.badge}</span>` : ''}
      <img src="${p.img}" alt="${p.name} — ${p.notes}" loading="lazy">
      ${p.alt ? `<img class="alt" src="${p.alt}" alt="" loading="lazy" aria-hidden="true">` : ''}
    </div>
    <div class="p-body">
      <div class="p-edition" lang="en">${p.edition}</div>
      <h3 class="p-name">${p.name}</h3>
      <p class="p-series" lang="en">${p.series}</p>
      <p class="p-notes" lang="en">${p.notes}</p>
      <p class="p-vessel">${p.vessel}</p>
      <div class="price">
        <div class="price-row"><span class="price-label">Fiyat:</span><span class="price-x">X TL</span><span class="price-tag">— Özel Teklif</span></div>
        <span class="price-note">Otel &amp; Kurumsal Özel Fiyatlandırma</span>
      </div>
      <div class="p-actions">
        <button class="btn btn-ghost" data-listen="${p.id}"><span>Dinle &amp; Keşfet</span></button>
        <button class="btn btn-line p-add" data-add="${p.id}"><span>+ Teklif Listesi</span></button>
      </div>
    </div>
  </article>`).join('');

/* ---------- Quote list ---------- */
let quote = store.get('lumina-quote', []).filter(i => byId(i.id));
const counts = $$('[data-count]');
function saveQuote() { store.set('lumina-quote', quote); }
function updateCounts(bump) {
  const n = quote.length;
  counts.forEach(c => { c.textContent = n; if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } });
  $$('[data-add]').forEach(b => {
    const inList = quote.some(i => i.id === b.dataset.add);
    b.classList.toggle('added', inList);
    b.querySelector('span').textContent = inList ? '✓ Listede · Çıkar' : '+ Teklif Listesi';
    b.setAttribute('aria-pressed', inList);
  });
}
function addToQuote(id, silent) {
  const item = byId(id); if (!item) return;
  const existing = quote.find(i => i.id === id);
  if (existing) { removeFromQuote(id); if (!silent) toast(item.name + ' teklif listesinden çıkarıldı'); return; }
  quote.push({ id, qty: id === 'kit' ? 1 : 24 });
  saveQuote(); updateCounts(true); renderQuote();
  try { syncStudioAdd(); } catch (e) {}
  if (!silent) toast(item.name + ' teklif listesine eklendi');
}
function removeFromQuote(id) {
  quote = quote.filter(i => i.id !== id); saveQuote(); updateCounts(); renderQuote();
  if (typeof syncStudioAdd === 'function') try { syncStudioAdd(); } catch (e) {}
}

const qList = $('#qList'), qEmpty = $('#qEmpty'), qSuggest = $('#qSuggest');
function renderQuote() {
  qList.innerHTML = quote.map(i => {
    const p = byId(i.id);
    const thumb = i.id === 'kit'
      ? `<div class="q-kit"><svg><use href="#emblem"/></svg></div>`
      : `<img src="${p.alt || p.img}" alt="">`;
    return `<li class="q-item" data-id="${i.id}">
      ${thumb}
      <div>
        <div class="q-name">${p.name}</div>
        <div class="q-meta" lang="en">${i.id === 'kit' ? p.series : p.series + ' · ' + p.notes}</div>
        <div class="q-price">Fiyat: X TL — Özel Teklif</div>
      </div>
      <div class="q-ctl">
        <div class="qty"><button type="button" data-dec aria-label="Azalt">−</button><input type="number" min="1" value="${i.qty}" aria-label="Adet"><button type="button" data-inc aria-label="Artır">+</button></div>
        <span class="q-unit">${i.id === 'kit' ? 'Set' : 'Adet'}</span>
        <button type="button" class="q-rm" data-rm aria-label="${p.name} ürününü listeden kaldır">✕ Kaldır</button>
      </div>
    </li>`;
  }).join('');
  qEmpty.hidden = quote.length > 0;
  $('#qClear').hidden = quote.length < 2;
  const missing = [...PRODUCTS, KIT].filter(p => !quote.some(i => i.id === p.id));
  qSuggest.innerHTML = missing.map(p => `<button type="button" data-suggest="${p.id}">+ ${p.name}</button>`).join('');
}
qList.addEventListener('click', e => {
  const li = e.target.closest('.q-item'); if (!li) return;
  const item = quote.find(i => i.id === li.dataset.id);
  const step = item.id === 'kit' ? 1 : 6;
  if (e.target.closest('[data-rm]')) {
    li.classList.add('out');
    setTimeout(() => { removeFromQuote(item.id); toast(byId(item.id).name + ' listeden kaldırıldı'); }, 220);
    return;
  }
  if (e.target.closest('[data-inc]')) item.qty += step;
  else if (e.target.closest('[data-dec]')) item.qty = Math.max(1, item.qty - step);
  else return;
  li.querySelector('input').value = item.qty; saveQuote();
});
qList.addEventListener('change', e => {
  if (e.target.tagName !== 'INPUT') return;
  const li = e.target.closest('.q-item'); const item = quote.find(i => i.id === li.dataset.id);
  item.qty = Math.max(1, parseInt(e.target.value, 10) || 1); e.target.value = item.qty; saveQuote();
});
$('#qClear').addEventListener('click', () => { quote = []; saveQuote(); updateCounts(); renderQuote(); toast('Teklif listesi temizlendi'); });
qSuggest.addEventListener('click', e => { const b = e.target.closest('[data-suggest]'); if (b) addToQuote(b.dataset.suggest, true); });

/* ---------- Drawer ---------- */
const drawer = $('#drawer');
let lastFocus = null;
function openDrawer() {
  lastFocus = document.activeElement;
  document.documentElement.classList.add('drawer-open'); document.body.classList.add('lock');
  drawer.setAttribute('aria-hidden', 'false');
  showStep('list');
  setTimeout(() => $('.drawer-close').focus(), 400);
}
function closeDrawer() {
  document.documentElement.classList.remove('drawer-open'); document.body.classList.remove('lock');
  drawer.setAttribute('aria-hidden', 'true');
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
function showStep(s) { $$('.drawer-step', drawer).forEach(el => el.hidden = el.dataset.step !== s); $('.drawer-body').scrollTop = 0; }
document.addEventListener('click', e => {
  if (e.target.closest('[data-open-drawer]')) { closeMenu(); openDrawer(); }
  else if (e.target.closest('[data-close-drawer]')) closeDrawer();
  const add = e.target.closest('[data-add]'); if (add) addToQuote(add.dataset.add);
  const listen = e.target.closest('[data-listen]');
  if (listen) { selectCandle(listen.dataset.listen); $('#studio').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#lightbox').classList.contains('open')) closeLightbox();
  else if (document.documentElement.classList.contains('drawer-open')) closeDrawer();
  else closeMenu();
});
$('#addKit').addEventListener('click', () => addToQuote('kit'));
$('#backToForm').addEventListener('click', () => showStep('list'));

/* ---------- Quote form → CEO office (WhatsApp) ---------- */
const form = $('#quoteForm'), fErr = $('#fErr');
let lastMessage = '';
form.addEventListener('submit', e => {
  e.preventDefault(); fErr.textContent = '';
  $$('input', form).forEach(i => i.classList.remove('err'));
  if (!quote.length) { fErr.textContent = 'Lütfen en az bir koleksiyon veya Keşif Kiti ekleyin.'; qEmpty.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  const bad = $$('[required]', form).filter(i => !i.value.trim());
  if (bad.length) { bad.forEach(i => i.classList.add('err')); fErr.textContent = 'Lütfen yıldızlı (*) alanları doldurun.'; bad[0].focus(); return; }
  const d = new FormData(form);
  const areas = d.getAll('area');
  const v = k => (d.get(k) || '').trim();
  const opt = (label, val) => val ? label + val : null;
  const lines = [
    'Merhaba Yiğithan Bey,',
    'Lumina Flame Candles için Keşif Kiti & Özel Teklif talebimi iletiyorum.',
    '',
    '— SEÇİMLER —',
    ...quote.map(i => { const p = byId(i.id); return `• ${p.name} (${p.series}) × ${i.qty} ${i.id === 'kit' ? 'set' : 'adet'}`; }),
    '',
    '— KURUM BİLGİLERİ —',
    'Ad Soyad: ' + v('name'),
    opt('Ünvan: ', v('title')),
    'Otel / Kurum: ' + v('org'),
    'Oda sayısı: ' + v('rooms'),
    opt('Şehir / Ülke: ', v('city')),
    'Telefon: ' + v('phone'),
    opt('E-posta: ', v('email')),
    opt('Kullanım alanları: ', areas.join(', ')),
    opt('Not: ', v('note'))
  ].filter(l => l !== null);
  lastMessage = lines.join('\n');
  const url = 'https://wa.me/' + CEO_PHONE + '?text=' + encodeURIComponent(lastMessage);
  $('#waAgain').href = url;
  const w = window.open(url, '_blank', 'noopener');
  showStep('done');
  if (!w) toast('WhatsApp\'ı açmak için butona dokunun');
});
$('#copyMsg').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(lastMessage); toast('Mesaj kopyalandı'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = lastMessage; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Mesaj kopyalandı'); } catch (er) { toast('Kopyalanamadı'); }
    ta.remove();
  }
});

/* ==========================================================
   HEARTH — real-time fireplace synthesis (Web Audio API)
   ========================================================== */
class Hearth {
  constructor() { this.ctx = null; this.on = false; this.p = PRODUCTS[0].profile; this.crackleAmt = .7; this.toneAmt = .35; this.vol = .75; }
  init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = 0;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = .003; comp.release.value = .25;
    this.analyser = c.createAnalyser(); this.analyser.fftSize = 1024; this.analyser.smoothingTimeConstant = .8;
    this.master.connect(comp); comp.connect(this.analyser); this.analyser.connect(c.destination);

    // warm room reverb
    this.bus = c.createGain();
    const verb = c.createConvolver(); verb.buffer = this.impulse(1.8, 3);
    const wet = c.createGain(); wet.gain.value = .2;
    this.bus.connect(this.master); this.bus.connect(verb); verb.connect(wet); wet.connect(this.master);

    this.white = this.noise('white', 2); this.brown = this.noise('brown', 5);

    // body of the fire: filtered brown noise
    const r = c.createBufferSource(); r.buffer = this.brown; r.loop = true;
    this.rumbleLP = c.createBiquadFilter(); this.rumbleLP.type = 'lowpass'; this.rumbleLP.frequency.value = 260; this.rumbleLP.Q.value = .4;
    this.rumbleG = c.createGain(); this.rumbleG.gain.value = .5;
    r.connect(this.rumbleLP); this.rumbleLP.connect(this.rumbleG); this.rumbleG.connect(this.bus); r.start();

    // breath of the flame: soft band of air
    const h = c.createBufferSource(); h.buffer = this.white; h.loop = true;
    this.hissBP = c.createBiquadFilter(); this.hissBP.type = 'bandpass'; this.hissBP.frequency.value = 2600; this.hissBP.Q.value = .55;
    this.hissG = c.createGain(); this.hissG.gain.value = .015;
    h.connect(this.hissBP); this.hissBP.connect(this.hissG); this.hissG.connect(this.bus); h.start();

    // calm tone: soft harmonic pad with slow breathing
    this.toneG = c.createGain(); this.toneG.gain.value = 0;
    const trem = c.createGain(); trem.gain.value = .8;
    const lfo = c.createOscillator(); lfo.frequency.value = .07;
    const lfoG = c.createGain(); lfoG.gain.value = .2; lfo.connect(lfoG); lfoG.connect(trem.gain); lfo.start();
    const toneLP = c.createBiquadFilter(); toneLP.type = 'lowpass'; toneLP.frequency.value = 900;
    this.toneG.connect(trem); trem.connect(toneLP); toneLP.connect(this.bus);
    this.oscs = [[1, .6, 0], [1.5, .22, 3], [2, .12, -4], [3, .04, 2]].map(([ratio, g, det]) => {
      const o = c.createOscillator(); o.type = 'sine'; o.detune.value = det;
      const og = c.createGain(); og.gain.value = g; o.connect(og); og.connect(this.toneG); o.start();
      return { o, ratio };
    });
    this.apply(true);
    return true;
  }
  impulse(dur, decay) {
    const c = this.ctx, len = Math.floor(c.sampleRate * dur), b = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  noise(type, sec) {
    const c = this.ctx, len = Math.floor(c.sampleRate * sec), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (type === 'brown') { last = (last + .02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return b;
  }
  apply(instant) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, k = instant ? .01 : .6, p = this.p;
    this.rumbleLP.frequency.setTargetAtTime(p.cut, t, k);
    this.oscs.forEach(({ o, ratio }) => o.frequency.setTargetAtTime(p.tone * ratio, t, k));
    this.toneG.gain.setTargetAtTime(this.toneAmt * .11, t, k);
  }
  setProfile(p) { this.p = p; this.apply(); }
  setCrackle(v) { this.crackleAmt = v; }
  setTone(v) { this.toneAmt = v; if (this.ctx) this.toneG.gain.setTargetAtTime(v * .11, this.ctx.currentTime, .2); }
  setVolume(v) { this.vol = v; if (this.ctx && this.on) this.master.gain.setTargetAtTime(v * .9, this.ctx.currentTime, .15); }
  start() {
    if (!this.ctx && !this.init()) return false;
    this.ctx.resume();
    this.on = true;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(this.vol * .9, this.ctx.currentTime, .5);
    this.next = this.ctx.currentTime + .05;
    clearTimeout(this.schedT); clearTimeout(this.flickT); clearTimeout(this.sleepT);
    this.schedule(); this.flicker();
    return true;
  }
  stop() {
    if (!this.ctx) return;
    this.on = false;
    this.master.gain.setTargetAtTime(0, this.ctx.currentTime, .25);
    clearTimeout(this.schedT); clearTimeout(this.flickT);
    this.sleepT = setTimeout(() => { if (!this.on) this.ctx.suspend(); }, 1600);
  }
  schedule() {
    if (!this.on) return;
    const c = this.ctx, p = this.p;
    if (this.next < c.currentTime) this.next = c.currentTime + .01;
    const rate = p.rate * (.12 + this.crackleAmt * 1.6);
    while (this.next < c.currentTime + .15) {
      if (this.crackleAmt > .01) this.crackle(this.next);
      this.next += -Math.log(1 - Math.random()) / Math.max(rate, .2);
    }
    this.schedT = setTimeout(() => this.schedule(), 40);
  }
  crackle(t) {
    const p = this.p, amt = .45 + this.crackleAmt * .8;
    if (Math.random() < p.pop) this.pop(t, amt);
    else this.click(t, (.25 + Math.random() * .75) * p.gain * amt);
    if (Math.random() < p.cluster) {
      const n = 2 + (Math.random() * 4 | 0); let tt = t;
      for (let i = 0; i < n; i++) { tt += .005 + Math.random() * .03; this.click(tt, (.12 + Math.random() * .4) * p.gain * amt); }
    }
  }
  click(t, amp, f, dur) {
    const c = this.ctx, p = this.p;
    const src = c.createBufferSource(); src.buffer = this.white;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass';
    bp.frequency.value = f || p.bright[0] + Math.random() * (p.bright[1] - p.bright[0]);
    bp.Q.value = .8 + Math.random() * 2.4;
    const g = c.createGain(); dur = dur || .004 + Math.random() * .022;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(amp, t + .0008);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    const pan = c.createStereoPanner ? c.createStereoPanner() : null;
    src.connect(bp); bp.connect(g);
    if (pan) { pan.pan.value = (Math.random() * 2 - 1) * .6; g.connect(pan); pan.connect(this.bus); } else g.connect(this.bus);
    src.start(t, Math.random() * 1.8, dur + .03);
    src.onended = () => { src.disconnect(); g.disconnect(); };
  }
  pop(t, amt) {
    const c = this.ctx;
    this.click(t, (.7 + Math.random() * .5) * amt * this.p.gain * 1.4, 500 + Math.random() * 900, .03 + Math.random() * .05);
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(110 + Math.random() * 70, t);
    o.frequency.exponentialRampToValueAtTime(50, t + .08);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.18 * amt, t + .002); g.gain.exponentialRampToValueAtTime(.0001, t + .1);
    o.connect(g); g.connect(this.bus); o.start(t); o.stop(t + .12);
    o.onended = () => { o.disconnect(); g.disconnect(); };
  }
  flicker() {
    if (!this.on) return;
    const t = this.ctx.currentTime, p = this.p;
    this.rumbleG.gain.setTargetAtTime(p.rumble * (.72 + Math.random() * .5), t, .12);
    this.hissG.gain.setTargetAtTime(p.hiss * (.6 + Math.random() * .9), t, .08);
    this.flickT = setTimeout(() => this.flicker(), 110 + Math.random() * 160);
  }
}
const hearth = new Hearth();

/* ---------- Studio UI ---------- */
const tabsEl = $('#studioTabs');
tabsEl.innerHTML = PRODUCTS.map(p => `<button class="s-tab" role="tab" data-candle="${p.id}" style="--pc:${p.color}" aria-selected="false"><i></i>${p.name}</button>`).join('');
let current = PRODUCTS[0];
const stageImg = $('#stageImg'), pyramidEl = $('#pyramid');
function selectCandle(id, first) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  current = p;
  $$('.s-tab', tabsEl).forEach(t => t.setAttribute('aria-selected', t.dataset.candle === id));
  $('.studio-bg').style.setProperty('--studio-glow', p.glow);
  $('#stageName').textContent = p.name;
  $('#stageEdition').textContent = p.edition + ' — ' + p.notes;
  $('#soundDesc').textContent = p.sound;
  $('#toneOut').textContent = p.profile.tone + ' Hz';
  if (first) { stageImg.src = p.stage; stageImg.alt = p.name + ' — ' + p.vessel; }
  else {
    stageImg.classList.add('swap');
    setTimeout(() => {
      const im = new Image(); im.onload = im.onerror = () => { stageImg.src = p.stage; stageImg.alt = p.name + ' — ' + p.vessel; requestAnimationFrame(() => stageImg.classList.remove('swap')); };
      im.src = p.stage;
    }, 300);
  }
  pyramidEl.innerHTML = p.pyramid.map(([lbl, n]) => `<div class="tier"><small>${lbl}</small><span>${n}</span></div>`).join('');
  $$('.tier', pyramidEl).forEach((el, i) => setTimeout(() => el.classList.add('show'), 80 + i * 140));
  hearth.setProfile(p.profile);
  if (typeof syncStudioAdd === 'function') syncStudioAdd();
}
tabsEl.addEventListener('click', e => { const b = e.target.closest('[data-candle]'); if (b) selectCandle(b.dataset.candle); });
tabsEl.addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const i = PRODUCTS.indexOf(current), n = (i + (e.key === 'ArrowRight' ? 1 : -1) + PRODUCTS.length) % PRODUCTS.length;
  selectCandle(PRODUCTS[n].id); $(`[data-candle="${PRODUCTS[n].id}"]`, tabsEl).focus();
});
selectCandle('blaze', true);

const playBtn = $('#playBtn');
playBtn.addEventListener('click', () => {
  if (hearth.on) { hearth.stop(); playBtn.classList.remove('on'); playBtn.setAttribute('aria-pressed', 'false'); $('.play-label').textContent = 'Akustik Yanış Sesini Dinle'; }
  else {
    if (!hearth.start()) { toast('Tarayıcınız Web Audio desteklemiyor'); return; }
    playBtn.classList.add('on'); playBtn.setAttribute('aria-pressed', 'true'); $('.play-label').textContent = 'Yanıyor — durdurmak için dokunun';
    startViz();
  }
});
function bindRange(id, outId, fn, fmt) {
  const el = $('#' + id), out = outId && $('#' + outId);
  const upd = () => { const v = el.value / 100; el.style.setProperty('--v', el.value + '%'); if (out && fmt) out.textContent = fmt(el.value); fn(v); };
  el.addEventListener('input', upd); upd();
}
bindRange('crackle', 'crackleOut', v => hearth.setCrackle(v), v => v + '%');
bindRange('tone', null, v => hearth.setTone(v));
bindRange('volume', 'volOut', v => hearth.setVolume(v), v => v + '%');
$('#studioAdd').addEventListener('click', () => { addToQuote(current.id); syncStudioAdd(); });
function syncStudioAdd() { const inList = quote.some(i => i.id === current.id); $('#studioAdd span').textContent = inList ? '✓ Listede — çıkarmak için dokunun' : 'Bu koleksiyonu teklif listesine ekle'; }

/* Visualizer */
const viz = $('#visualizer'), vctx = viz.getContext('2d'), flameEl = $('.stage-flame');
let vizRAF = null, studioVisible = false, idlePhase = 0;
function sizeViz() { const r = viz.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); viz.width = r.width * d; viz.height = r.height * d; }
sizeViz(); addEventListener('resize', sizeViz);
const fbins = new Uint8Array(512);
function drawViz() {
  const w = viz.width, h = viz.height; vctx.clearRect(0, 0, w, h);
  const bars = 64, gap = w / bars, mid = h / 2;
  let level = 0;
  if (hearth.on && hearth.analyser) {
    hearth.analyser.getByteFrequencyData(fbins);
    for (let i = 0; i < 200; i++) level += fbins[i];
    level = Math.min(1, level / (200 * 140));
  }
  const grad = vctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, 'rgba(156,122,30,.2)'); grad.addColorStop(.5, 'rgba(233,215,155,.95)'); grad.addColorStop(1, 'rgba(156,122,30,.2)');
  vctx.fillStyle = grad;
  idlePhase += .03;
  for (let i = 0; i < bars; i++) {
    const center = Math.abs(i - bars / 2) / (bars / 2);
    let v;
    if (hearth.on && hearth.analyser) { const bi = Math.floor(Math.pow(center, 1.6) * 180) + 2; v = fbins[bi] / 255; }
    else v = .04 + Math.sin(idlePhase + i * .35) * .02;
    const bh = Math.max(1.5, v * mid * .95);
    vctx.fillRect(i * gap + gap * .3, mid - bh, gap * .4, bh * 2);
  }
  flameEl.style.setProperty('--flame-o', (.25 + level * .9).toFixed(3));
  if (hearth.on || studioVisible) vizRAF = requestAnimationFrame(drawViz); else vizRAF = null;
}
function startViz() { if (!vizRAF) vizRAF = requestAnimationFrame(drawViz); }
new IntersectionObserver(([e]) => {
  studioVisible = e.isIntersecting;
  if (studioVisible) { sizeViz(); startViz(); }
}).observe($('#studio'));
document.addEventListener('visibilitychange', () => {
  if (document.hidden && hearth.on) { hearth.stop(); playBtn.classList.remove('on'); playBtn.setAttribute('aria-pressed', 'false'); $('.play-label').textContent = 'Akustik Yanış Sesini Dinle'; }
});

/* ---------- Hero embers ---------- */
(function embers() {
  const cv = $('.embers'); if (!cv || reduceMotion) return;
  const ctx = cv.getContext('2d'); let w, h, parts = [], running = true, raf;
  const d = Math.min(devicePixelRatio || 1, 2);
  function size() { w = cv.offsetWidth; h = cv.offsetHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); const n = Math.min(90, Math.floor(w / 16)); parts = Array.from({ length: n }, () => spawn(true)); }
  function spawn(init) {
    return { x: w * (.35 + Math.random() * .65), y: init ? Math.random() * h : h + 10, r: .5 + Math.random() * 1.8, vy: .25 + Math.random() * .8, sway: Math.random() * 6.28, sp: .005 + Math.random() * .02, life: 0, max: 300 + Math.random() * 500, hue: 30 + Math.random() * 18 };
  }
  function tick() {
    ctx.clearRect(0, 0, w, h); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]; p.life++; p.y -= p.vy; p.sway += p.sp; p.x += Math.sin(p.sway) * .35;
      const a = Math.sin(Math.min(1, p.life / p.max) * Math.PI) * (.55 + Math.random() * .25);
      if (p.life > p.max || p.y < -10) { parts[i] = spawn(); continue; }
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `hsla(${p.hue},95%,72%,${a})`); g.addColorStop(1, `hsla(${p.hue},95%,50%,0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.283); ctx.fill();
    }
    if (running) raf = requestAnimationFrame(tick);
  }
  size(); addEventListener('resize', () => { clearTimeout(size.t); size.t = setTimeout(size, 200); });
  new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) { cancelAnimationFrame(raf); tick(); } }).observe($('.hero'));
})();

/* ---------- Custom cursor ---------- */
if (finePointer && !reduceMotion) {
  const cur = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring');
  let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; cur.classList.remove('hidden'); }, { passive: true });
  document.addEventListener('pointerleave', () => cur.classList.add('hidden'));
  (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', e => { cur.classList.toggle('hover', !!e.target.closest('a,button,input,label,textarea,.card3d,.g-item')); });
}

/* ---------- Nav ---------- */
const nav = $('#nav');
const burger = $('.burger'), menu = $('.mobile-menu');
function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); if (!document.documentElement.classList.contains('drawer-open')) document.body.classList.remove('lock'); }
burger.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
  document.body.classList.toggle('lock', open);
});
$$('a', menu).forEach(a => a.addEventListener('click', closeMenu));
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 40);
  const kb = $('.kit-bg'), kit = $('#kit');
  if (kb && !reduceMotion) { const r = kit.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) kb.style.setProperty('--py', ((r.top - innerHeight / 2) * -.12).toFixed(1) + 'px'); }
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const links = $$('.nav-links a');
const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); });
}, { rootMargin: '-45% 0px -50% 0px' });
['collection', 'studio', 'hospitality', 'atelier', 'ceo'].forEach(id => secObs.observe(document.getElementById(id)));

/* ---------- Reveal ---------- */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, sibs = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 90 + 'ms';
    el.classList.add('in'); revObs.unobserve(el);
  });
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => revObs.observe(el));

/* ---------- 3D business card ---------- */
const card = $('#card3d'), cardInner = $('.card-inner', card);
card.dataset.theme = store.get('lumina-card', 'obsidian');
$$('.theme-chip').forEach(c => { const on = c.dataset.theme === card.dataset.theme; c.classList.toggle('active', on); c.setAttribute('aria-checked', on); });
const hoverFlip = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (hoverFlip) {
  card.addEventListener('pointerenter', () => card.classList.add('flipped'));
  card.addEventListener('pointerleave', () => { card.classList.remove('flipped'); card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--rx', ((.5 - y) * 14).toFixed(2) + 'deg');
    card.style.setProperty('--ry', ((x - .5) * 18).toFixed(2) + 'deg');
    card.style.setProperty('--mx', (card.classList.contains('flipped') ? 100 - x * 100 : x * 100) + '%');
    card.style.setProperty('--my', y * 100 + '%');
  });
}
card.addEventListener('click', () => card.classList.toggle('flipped'));
card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('flipped'); } });
$$('.theme-chip').forEach(c => c.addEventListener('click', () => {
  $$('.theme-chip').forEach(o => { o.classList.toggle('active', o === c); o.setAttribute('aria-checked', o === c); });
  card.dataset.theme = c.dataset.theme; store.set('lumina-card', c.dataset.theme);
  card.classList.remove('flipped');
}));
$('#vcardBtn').addEventListener('click', () => {
  const v = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Ateş;Yiğithan;;;', 'FN:Yiğithan Ateş', 'ORG:Lumina Flame Candles', 'TITLE:CEO',
    'TEL;TYPE=CELL,VOICE:+90 552 453 0668', 'URL:' + location.href.split('#')[0], 'NOTE:Premium Soy Wax | Hand-Poured in Small Batches', 'END:VCARD'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard;charset=utf-8' }));
  a.download = 'Yigithan-Ates-Lumina-Flame-Candles.vcf';
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('Kartvizit indirildi');
});

/* ---------- Lightbox ---------- */
const lb = $('#lightbox'), lbImg = $('img', lb);
$$('.g-item').forEach(g => g.addEventListener('click', () => {
  lbImg.src = g.dataset.full; lbImg.alt = $('img', g).alt;
  lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
}));
function closeLightbox() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); if (!document.documentElement.classList.contains('drawer-open')) document.body.classList.remove('lock'); }
lb.addEventListener('click', closeLightbox);

/* ---------- Init ---------- */
$('#year').textContent = new Date().getFullYear();
updateCounts(); renderQuote();
})();
