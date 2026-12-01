/* Erika Morgera · interazioni (vanilla JS, nessuna dipendenza) */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = n => String(n).padStart(2, '0');

  /* ---------------------------------------------------------
     DATI · gallery, recensioni, press (solo contenuti reali)
     --------------------------------------------------------- */
  const W = 'wedding', P = 'party';
  const G = [
    ['gallery/fl108121', W, 'Villa romana, archi fioriti', 1620, 1080],
    ['gallery/1005-elefed-copia', W, 'Allestimento in chiesa', 1800, 1200],
    ['party/di-compleanno-erika-morgera', P, 'Party tra palloncini e rose', 1500, 1001],
    ['gallery/fl108043', W, 'Arco di fiori bianchi', 720, 1080],
    ['gallery/2856-mausar', W, 'Tavolo imperiale con fiori sospesi', 1800, 1197],
    ['gallery/fl108180', W, 'Mise en place rosa cipria', 1620, 1080],
    ['gallery/nabis-photographers-966-websize', W, 'Il primo ballo tra le fontane di luce', 1600, 1065],
    ['gallery/fed06658', W, 'Arco fiorito su Roma', 800, 1200],
    ['party/addobbi-raffinato', P, 'Allestimento in fucsia e candele', 1500, 1000],
    ['gallery/composizione-di-fiori', W, 'Glicini sospesi nel bosco', 1500, 1000],
    ['gallery/fl108208', W, 'Centrotavola di rose bianche', 1620, 1080],
    ['gallery/va206563', W, 'Villa storica illuminata al tramonto', 1620, 1080],
    ['gallery/1272-elefed-copia', W, 'L’ingresso della sposa', 800, 1200],
    ['gallery/2890-elefed', W, 'Sedute dorate e composizioni bianche', 1800, 1200],
    ['party/di-compleanno-rosa-e-oro', P, 'Sweet table rosa e oro', 1500, 1000],
    ['gallery/sposi', W, 'Gli sposi al tramonto', 1000, 667],
    ['gallery/fl108196', W, 'Lampadari tra i fiori', 1620, 1080],
    ['gallery/nabis-photographers-769-websize', W, 'Tavolo a serpentina', 1600, 1065],
    ['gallery/img-7018', W, 'Tavolata sotto il gazebo', 800, 1200],
    ['party/fuochi-dartificio', P, 'Fontane di luce', 1500, 1000],
    ['gallery/fl108039', W, 'Tavola con tovaglioli rosa', 1620, 1080],
    ['gallery/matrimonio-chic-wedding-cake', W, 'Wedding cake', 1500, 1000],
    ['gallery/fl108199', W, 'Erika sotto l’arco fiorito', 720, 1080],
    ['gallery/va109980', W, 'Ricevimento sotto la tensostruttura', 1800, 1200],
    ['party/intrattenimento-raffinato', P, 'Performance live', 1500, 1000],
    ['gallery/fl108250', W, 'Candele e fiori a lume di sera', 1620, 1080],
    ['gallery/in-giardino', W, 'Matrimonio in giardino', 799, 1200],
    ['gallery/fl108123', W, 'Archi fioriti al calar della sera', 1620, 1080],
    ['gallery/sweet-table', W, 'Sweet table', 1500, 844],
    ['party/di-compleanno-allestimento-raffinato', P, 'Sala per una festa raffinata', 1500, 1001],
    ['gallery/fl108567', W, 'Il taglio della torta', 1620, 1080],
    ['gallery/allestimento-chiesa', W, 'Allestimento della chiesa', 1500, 1000],
    ['gallery/fl108175', W, 'Ogni dettaglio, a mano', 1620, 1080],
    ['gallery/2844-mausar-copia', W, 'Fiori sospesi sopra la tavola', 799, 1200],
    ['gallery/fl108308', W, 'La villa di notte', 1620, 1080],
    ['party/di-compleanno-tavolo-dolci', P, 'Tavolo dei dolci', 1500, 1001],
    ['gallery/bouquet', W, 'Il bouquet', 1500, 1001],
    ['gallery/fl108147', W, 'Gli sposi con Erika e Riccardo', 1620, 1080],
    ['gallery/nel-bosco', W, 'Matrimonio nel bosco', 802, 1200],
    ['gallery/fl108045', W, 'Tavolata sotto gli archi fioriti', 1620, 1080],
    ['party/fiori-luci', P, 'Fiori e luci', 1500, 1000],
    ['gallery/tavolo-dei-dolci', W, 'Tavolo dei dolci', 1500, 1000],
    ['gallery/fl108213', W, 'Facciata con archi di fiori', 720, 1080],
    ['gallery/85s-8485-copia', W, 'Cerimonia a bordo piscina', 1800, 1200],
    ['gallery/fl108189', W, 'Sottopiatto con rosa', 1620, 1080],
    ['gallery/matrimonio-chic-allestimento-tavoli', W, 'Allestimento chic dei tavoli', 1500, 1000],
    ['party/torta-raffinato', P, 'Torta scenografica', 1500, 1000],
    ['gallery/fl108240', W, 'Archi illuminati', 1620, 1080],
    ['gallery/erika-morgera', W, 'Erika tra i glicini', 1500, 1000],
    ['gallery/img-6867', W, 'Mise en place oro e rosa', 800, 1200],
    ['gallery/fl108217', W, 'Centrotavola lungo la tavolata', 1620, 1080],
    ['party/di-compleanno-centrotavola-raffinato', P, 'Centrotavola raffinato', 801, 1200],
    ['gallery/va206541', W, 'Archi fioriti nel giardino', 1620, 1080],
    ['gallery/allestimento-floreale', W, 'Composizione floreale', 1500, 998],
    ['gallery/fl108172', W, 'Erika e Riccardo al lavoro', 1620, 1080],
    ['gallery/tavolata-allaperto', W, 'Tavolata all’aperto', 1000, 667],
    ['party/team', P, 'Il team', 1500, 1000],
    ['gallery/fl108118', W, 'Dettaglio della tavola', 720, 1080],
    ['gallery/centrotavola-floreale', W, 'Centrotavola floreale', 802, 1200],
    ['gallery/fl108248', W, 'Ultimi ritocchi prima degli ospiti', 1620, 1080],
    ['gallery/rose-su-tavolo', W, 'Rose sul tavolo', 667, 1000],
    ['party/raffinato', P, 'Party raffinato', 801, 1200],
    ['gallery/fl108218', W, 'Calici e rose', 1620, 1080],
    ['gallery/va206536', W, 'Villa con archi fioriti', 1620, 1080],
    ['gallery/tavolata-allestita', W, 'Tavolata allestita', 1000, 667],
    ['gallery/fl108322', W, 'Festa con il team', 1620, 1080],
    ['party/di-compleanno-cake-pops', P, 'Cake pops', 1500, 1000],
    ['gallery/fl108044', W, 'Tovagliolo annodato', 1620, 1080],
    ['gallery/1591-elefed-copia', W, 'La chiesa', 800, 1200],
    ['gallery/nabis-photographers-752-websize', W, 'Ricevimento in giardino', 1600, 1065],
    ['party/sala-raffinato', P, 'Sala allestita', 1500, 1000],
    ['gallery/fl108116', W, 'Sottopiatto dorato', 1620, 1080],
    ['gallery/va206528', W, 'Arco di fiori', 720, 1080],
    ['gallery/fl108207', W, 'Lampadari e archi', 1620, 1080],
    ['party/di-compleanno-allestimeno-sala-raffinato', P, 'Sala da festa', 1500, 1002],
    ['gallery/fl108120', W, 'Calici e fiori bianchi', 1620, 1080],
    ['gallery/fl108210', W, 'Mise en place', 1620, 1080],
    ['gallery/fl108185', W, 'Erika e Riccardo', 1620, 1080],
    ['gallery/fl108203', W, 'Sotto l’arco', 720, 1080],
  ];

  const REVIEWS = [
    ['La mia Erika! Come avrei fatto senza di te. Sei stata fondamentale… Cuore e passione, questo sei! Grazie per aver contribuito a rendere perfetto il nostro matrimonio!', 'Alessia De Angelis', 'erikamorgera.it'],
    ['Erika e Riccardo avete realizzato il sogno della nostra vita.', 'Valentina', 'Matrimonio.com · 2024'],
    ['Propositiva, solare, energica, dolce e professionale! Abbiamo avuto i complimenti da tutti per come era organizzato ogni minimo dettaglio. Grazie Erika, tu fai la differenza.', 'Paola Pappalepore', 'erikamorgera.it'],
    ['Hanno pensato a tutto, e infatti è andato tutto benissimo: abbiamo creato dei ricordi indelebili.', 'Melania', 'Matrimonio.com · 2024'],
    ['Erika è stata straordinaria! Ha realizzato un allestimento chic, elegante e raffinato, che ha lasciato gli ospiti strabilianti!', 'Matteo Farina', 'erikamorgera.it'],
    ['Erika ha subito intuito e trasformato la nostra idea di matrimonio in realtà.', 'Ciro', 'Matrimonio.com · 2022'],
    ['Sono due professionisti fantastici che con serietà e dedizione sono in grado di trasformare ogni evento in una favola!', 'Margherita', 'Matrimonio.com · 2021'],
    ['È la migliore, ha cura di ogni dettaglio e suggerimenti ai quali non si perverrebbe facendo da soli.', 'Laura', 'Matrimonio.com · 2019'],
    ['Erika non è stata per noi solo una wedding planner, ma un’amica e una sorella.', 'Marialaura', 'Matrimonio.com · 2018'],
  ];

  const PRESS = [
    ['press8', 'Elle Spose'], ['press6', 'Erika Morgera, servizio'],
    ['press10', 'White Sposa'], ['novella', 'Novella 2000'], ['press7', 'Erika Morgera, intervista'],
    ['press1', 'Ora'], ['press17', 'Event planner for celebrities'], ['press3', 'Bella'],
    ['press15', 'La wedding designer Erika Morgera'], ['press13', 'Banchetti d’arte'], ['press9', 'Styling Erika Morgera'],
    ['press4', 'Sposarsi a Natale'], ['press2', 'Incontri incredibili'], ['press14', 'Ora'],
    ['press20', 'Ora'], ['press16', 'Ora'], ['mio-17-gennaio-2020-tot-1', 'Mio · gennaio 2020'],
  ];

  /* ---------------------------------------------------------
     LOADER
     --------------------------------------------------------- */
  const loader = $('.loader');
  const bar = $('.loader__bar i');
  let loaded = false;
  const finishLoad = () => {
    if (loaded) return; loaded = true;
    bar && bar.style.setProperty('--p', 1);
    setTimeout(() => { document.body.classList.remove('is-loading'); startHero(); }, reduce ? 0 : 450);
  };
  {
    const first = $('.hero__slide img');
    let p = 0;
    const tick = setInterval(() => { p = Math.min(.9, p + Math.random() * .18); bar && bar.style.setProperty('--p', p); }, 180);
    const done = () => { clearInterval(tick); finishLoad(); };
    if (first.complete) setTimeout(done, 600); else { first.addEventListener('load', () => setTimeout(done, 300)); first.addEventListener('error', done); }
    setTimeout(done, 3500); // fallback
  }

  /* ---------------------------------------------------------
     SPLIT TEXT (hero titles)
     --------------------------------------------------------- */
  const splitWords = (el, cls = 'w') => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = cls;
            if (cls === 'w') { const inner = document.createElement('span'); inner.textContent = part; w.append(inner); }
            else w.textContent = part;
            w.style.setProperty('--i', i++);
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    return i;
  };
  $$('[data-split]').forEach(el => { el.setAttribute('aria-label', el.textContent.trim()); splitWords(el); });

  /* ---------------------------------------------------------
     HERO SLIDESHOW
     --------------------------------------------------------- */
  const hero = $('.hero');
  const slides = $$('.hero__slide');
  const titles = $$('.hero__title');
  const dots = $$('.hero__dots button');
  const DUR = 6500;
  let hIdx = 0, hTimer = null;
  const goHero = i => {
    hIdx = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === hIdx));
    titles.forEach((t, k) => { t.classList.toggle('is-active', k === hIdx); if (k) t.setAttribute('aria-hidden', k !== hIdx); });
    dots.forEach((d, k) => { d.classList.toggle('is-active', k === hIdx); d.setAttribute('aria-selected', k === hIdx); });
    // restart progress animation
    const fill = dots[hIdx] && dots[hIdx].querySelector('i');
    if (fill) { fill.style.animation = 'none'; void fill.offsetWidth; fill.style.animation = ''; }
  };
  const scheduleHero = () => { clearTimeout(hTimer); if (!reduce) hTimer = setTimeout(() => { goHero(hIdx + 1); scheduleHero(); }, DUR); };
  function startHero() { hero.style.setProperty('--dur', DUR + 'ms'); goHero(0); scheduleHero(); }
  dots.forEach((d, k) => d.addEventListener('click', () => { goHero(k); scheduleHero(); }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(hTimer); else scheduleHero(); });

  /* ---------------------------------------------------------
     NAV · solid on scroll, hide on scroll down, current section
     --------------------------------------------------------- */
  const nav = $('.nav');
  let lastY = 0;
  const onNav = y => {
    nav.classList.toggle('is-solid', y > 40);
    const down = y > lastY && y > innerHeight * .8;
    if (!document.body.classList.contains('menu-open')) nav.classList.toggle('is-hidden', down);
    lastY = y;
  };
  const navLinks = $$('.nav__links a');
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => secObs.observe(s));

  /* mobile menu */
  const burger = $('.burger'), menu = $('#menu');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    menu.setAttribute('aria-hidden', !open);
    if (open) setTimeout(() => $('a', menu).focus({ preventScroll: true }), 400);
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });

  /* ---------------------------------------------------------
     REVEAL ON SCROLL
     --------------------------------------------------------- */
  const revObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px', threshold: .01 });
  const observeReveal = root => $$('[data-reveal]', root).forEach(el => revObs.observe(el));
  observeReveal(document);

  /* ---------------------------------------------------------
     WORD FILL (intro) + PARALLAX + METHOD + PROGRESS · un solo rAF
     --------------------------------------------------------- */
  const words = $('[data-words]');
  let wordEls = [];
  if (words) { splitWords(words, 'wd'); wordEls = $$('.wd', words); }

  const parallax = reduce ? [] : $$('[data-parallax]').map(el => ({ el, s: parseFloat(el.dataset.parallax) }));
  const method = $('.method');
  const track = $('.method__track');
  const mBar = $('.method__progress');
  const totop = $('.totop');
  const mqDesk = matchMedia('(min-width: 901px)');

  const sizeMethod = () => {
    if (!mqDesk.matches || reduce) { method.style.removeProperty('--method-h'); track.style.transform = ''; return; }
    const dist = track.scrollWidth - innerWidth;
    method.style.setProperty('--method-h', (innerHeight + Math.max(0, dist)) + 'px');
  };

  let ticking = false;
  const frame = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    onNav(y);

    // word fill
    if (wordEls.length) {
      if (reduce) wordEls.forEach(w => w.classList.add('on'));
      else {
        const r = words.getBoundingClientRect();
        const p = clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1);
        const n = Math.round(p * wordEls.length);
        wordEls.forEach((w, i) => w.classList.toggle('on', i < n));
      }
    }

    // parallax
    parallax.forEach(({ el, s }) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const c = r.top + r.height / 2 - vh / 2;
      const lim = r.height * .07; // l'immagine è più alta del 15%: mai bordi scoperti
      el.style.transform = `translate3d(0, ${clamp(c * s, -lim, lim).toFixed(1)}px, 0)`;
    });

    // horizontal method
    if (mqDesk.matches && !reduce) {
      const r = method.getBoundingClientRect();
      const dist = Math.max(0, track.scrollWidth - innerWidth);
      const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
      track.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
      mBar.style.setProperty('--mp', p.toFixed(3));
    }

    // page progress (to-top ring)
    const max = document.documentElement.scrollHeight - vh;
    totop.style.setProperty('--sp', (y / Math.max(1, max)).toFixed(3));
  };
  const requestFrame = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', requestFrame, { passive: true });
  addEventListener('resize', () => { sizeMethod(); requestFrame(); });
  mqDesk.addEventListener('change', () => { sizeMethod(); requestFrame(); });
  addEventListener('load', () => { sizeMethod(); requestFrame(); });
  sizeMethod(); frame();

  /* ---------------------------------------------------------
     COUNTERS
     --------------------------------------------------------- */
  const countObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    countObs.unobserve(e.target);
    const el = e.target, to = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0);
    if (reduce) { el.textContent = to.toFixed(dec); return; }
    const t0 = performance.now(), d = 2200;
    const step = t => {
      const k = clamp((t - t0) / d, 0, 1), eased = 1 - Math.pow(1 - k, 4);
      el.textContent = (to * eased).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => countObs.observe(el));

  /* ---------------------------------------------------------
     TABS (chi siamo)
     --------------------------------------------------------- */
  const tabList = $('.tabs__list');
  if (tabList) {
    const tabs = $$('[role="tab"]', tabList), ink = $('.tabs__ink', tabList);
    const moveInk = t => { ink.style.width = t.offsetWidth + 'px'; ink.style.transform = `translateX(${t.offsetLeft}px)`; };
    const select = t => {
      tabs.forEach(b => {
        const on = b === t;
        b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        const p = document.getElementById(b.getAttribute('aria-controls'));
        p.hidden = !on; p.classList.toggle('is-active', on);
      });
      moveInk(t);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return; e.preventDefault();
        const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n);
      });
    });
    const init = () => moveInk(tabs.find(t => t.getAttribute('aria-selected') === 'true'));
    document.fonts ? document.fonts.ready.then(init) : init();
    addEventListener('resize', init);
  }

  /* ---------------------------------------------------------
     SERVICES · accordion + floating preview
     --------------------------------------------------------- */
  const svcItems = $$('.svc__item');
  svcItems.forEach(item => {
    const head = $('.svc__head', item);
    head.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      svcItems.forEach(o => { o.classList.remove('is-open'); $('.svc__head', o).setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); }
    });
  });

  const float = $('.svc__float');
  if (float && fine && !reduce) {
    const imgs = {};
    svcItems.forEach(it => {
      const im = new Image(); im.src = it.dataset.img; im.alt = ''; im.style.opacity = 0; im.decoding = 'async';
      float.append(im); imgs[it.dataset.img] = im;
    });
    let fx = 0, fy = 0, tx = 0, ty = 0, active = false, raf = null;
    const loop = () => {
      fx += (tx - fx) * .14; fy += (ty - fy) * .14;
      const rot = clamp((tx - fx) * .05, -8, 8);
      float.style.transform = `translate3d(${fx}px, ${fy}px, 0) translate(-50%, -50%) rotate(${rot}deg)`;
      raf = active || Math.abs(tx - fx) > .5 ? requestAnimationFrame(loop) : null;
    };
    svcItems.forEach(it => {
      const head = $('.svc__head', it);
      head.addEventListener('mouseenter', e => {
        if (it.classList.contains('is-open')) return;
        if (!active) { fx = tx = e.clientX + 170; fy = ty = e.clientY; }
        active = true; float.classList.add('is-on');
        Object.entries(imgs).forEach(([k, im]) => { im.style.opacity = k === it.dataset.img ? 1 : 0; im.style.transform = k === it.dataset.img ? 'scale(1)' : 'scale(1.1)'; });
        if (!raf) raf = requestAnimationFrame(loop);
      });
      head.addEventListener('mousemove', e => { tx = e.clientX + 170; ty = e.clientY; if (it.classList.contains('is-open')) { active = false; float.classList.remove('is-on'); } });
      head.addEventListener('mouseleave', () => { active = false; float.classList.remove('is-on'); });
      head.addEventListener('click', () => { active = false; float.classList.remove('is-on'); });
    });
  }

  /* ---------------------------------------------------------
     LIGHTBOX (condiviso da gallery e press)
     --------------------------------------------------------- */
  const lb = $('.lb'), lbFig = $('.lb__fig'), lbCap = $('figcaption', lb), lbCount = $('.lb__count', lb);
  const lbImg = new Image(); lbImg.alt = ''; lbFig.prepend(lbImg);
  let lbSet = [], lbI = 0, lbReturn = null;
  const lbShow = i => {
    lbI = (i + lbSet.length) % lbSet.length;
    const it = lbSet[lbI];
    lbImg.classList.add('is-swap');
    const pre = new Image();
    pre.onload = pre.onerror = () => { lbImg.src = it.src; lbImg.alt = it.cap; lbImg.classList.remove('is-swap'); };
    pre.src = it.src;
    lbCap.textContent = it.cap;
    lbCount.textContent = `${pad(lbI + 1)} / ${pad(lbSet.length)}`;
    // preload neighbour
    const nx = lbSet[(lbI + 1) % lbSet.length]; if (nx) new Image().src = nx.src;
  };
  const lbOpen = (set, i, from) => {
    lbSet = set; lbReturn = from || document.activeElement;
    lb.hidden = false; document.body.classList.add('lb-open');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    lbShow(i); $('.lb__close', lb).focus();
  };
  const lbClose = () => {
    lb.classList.remove('is-open'); document.body.classList.remove('lb-open');
    setTimeout(() => { lb.hidden = true; lbImg.removeAttribute('src'); }, 400);
    lbReturn && lbReturn.focus && lbReturn.focus({ preventScroll: true });
  };
  $('.lb__close', lb).addEventListener('click', lbClose);
  $('.lb__prev', lb).addEventListener('click', () => lbShow(lbI - 1));
  $('.lb__next', lb).addEventListener('click', () => lbShow(lbI + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target === lbFig) lbClose(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowRight') lbShow(lbI + 1);
    if (e.key === 'ArrowLeft') lbShow(lbI - 1);
    if (e.key === 'Tab') { // focus trap
      const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let sx = null;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1));
  });

  /* ---------------------------------------------------------
     GALLERY · filtri + carica altre
     --------------------------------------------------------- */
  const grid = $('[data-grid]'), moreBtn = $('[data-more]'), moreWrap = $('.gallery__more');
  const PAGE = 15;
  let filter = 'all', shown = PAGE;
  const counts = { all: G.length, wedding: G.filter(g => g[1] === W).length, party: G.filter(g => g[1] === P).length };
  $$('.filters button').forEach(b => { $('sup', b).textContent = counts[b.dataset.filter]; });

  const tileObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); tileObs.unobserve(e.target); }
  }), { rootMargin: '0px 0px -5% 0px' });

  const renderGrid = (fromIndex = 0) => {
    const list = G.filter(g => filter === 'all' || g[1] === filter);
    const set = list.map(([p, , cap]) => ({ src: `assets/img/${p}.webp`, cap }));
    if (fromIndex === 0) grid.innerHTML = '';
    list.slice(fromIndex, shown).forEach(([p, cat, cap, w, h], k) => {
      const i = fromIndex + k;
      const a = document.createElement('a');
      a.className = 'tile'; a.href = `assets/img/${p}.webp`; a.dataset.cursor = 'Guarda';
      a.style.transitionDelay = `${(k % 3) * 80}ms`;
      a.innerHTML = `<img src="assets/img/${p}-sm.webp" width="${w}" height="${h}" alt="${cap}" loading="lazy" decoding="async"><span>${cat === W ? 'Wedding' : 'Party'} · ${cap}</span>`;
      a.addEventListener('click', e => { e.preventDefault(); lbOpen(set, i, a); });
      grid.append(a); tileObs.observe(a);
    });
    moreWrap.hidden = shown >= list.length;
    bindCursor(grid);
  };
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.filter === filter) return;
    $$('.filters button').forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b); });
    filter = b.dataset.filter; shown = PAGE;
    grid.style.transition = 'opacity .35s'; grid.style.opacity = 0;
    setTimeout(() => { renderGrid(0); grid.style.opacity = 1; }, reduce ? 0 : 350);
  }));
  moreBtn.addEventListener('click', () => { const from = shown; shown += PAGE; renderGrid(from); });

  /* ---------------------------------------------------------
     REVIEWS SLIDER
     --------------------------------------------------------- */
  const rv = $('[data-rv]');
  if (rv) {
    const stage = $('.rv__stage', rv), cur = $('.rv__count b', rv);
    $('.rv__count span', rv).textContent = pad(REVIEWS.length);
    const els = REVIEWS.map(([q, who, src]) => {
      const s = document.createElement('figure'); s.className = 'rv__slide'; s.style.margin = 0;
      s.innerHTML = `<blockquote></blockquote><figcaption class="rv__who">${who}<small>${src}</small></figcaption>`;
      const bq = $('blockquote', s); bq.textContent = q; splitWords(bq, 'w-plain');
      $$('.w-plain', bq).forEach(w => w.className = 'w');
      stage.append(s); return s;
    });
    let ri = 0, rt = null;
    const go = i => {
      ri = (i + els.length) % els.length;
      els.forEach((s, k) => { s.classList.toggle('is-active', k === ri); s.setAttribute('aria-hidden', k !== ri); });
      cur.textContent = pad(ri + 1);
    };
    const auto = () => { clearInterval(rt); if (!reduce) rt = setInterval(() => go(ri + 1), 8000); };
    $('[data-rv-prev]', rv).addEventListener('click', () => { go(ri - 1); auto(); });
    $('[data-rv-next]', rv).addEventListener('click', () => { go(ri + 1); auto(); });
    rv.addEventListener('mouseenter', () => clearInterval(rt));
    rv.addEventListener('mouseleave', auto);
    let rx = null;
    rv.addEventListener('touchstart', e => { rx = e.touches[0].clientX; }, { passive: true });
    rv.addEventListener('touchend', e => { if (rx == null) return; const dx = e.changedTouches[0].clientX - rx; rx = null; if (Math.abs(dx) > 40) { go(ri + (dx < 0 ? 1 : -1)); auto(); } });
    go(0);
    new IntersectionObserver(([e]) => e.isIntersecting ? auto() : clearInterval(rt)).observe(rv);
  }

  /* ---------------------------------------------------------
     PRESS RAIL (loop infinito, click → lightbox)
     --------------------------------------------------------- */
  const pTrack = $('[data-press] .press__track');
  if (pTrack) {
    const set = PRESS.map(([f, cap]) => ({ src: `assets/img/press/${f}.webp`, cap }));
    const build = (clone) => PRESS.forEach(([f, cap], i) => {
      const b = document.createElement('button');
      b.className = 'press__item'; b.dataset.cursor = 'Leggi';
      b.setAttribute('aria-label', `Apri: ${cap}`);
      if (clone) { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); }
      b.innerHTML = `<img src="assets/img/press/${f}-sm.webp" alt="${clone ? '' : cap}" loading="lazy" decoding="async">`;
      b.addEventListener('click', () => lbOpen(set, i, b));
      pTrack.append(b);
    });
    build(false); build(true);
  }

  /* ---------------------------------------------------------
     CONTACT FORM → email / WhatsApp precompilati
     --------------------------------------------------------- */
  const form = $('[data-form]');
  if (form) {
    const range = $('#f-ospiti'), out = $('[data-out]', form), note = $('.form__note', form);
    const paint = () => {
      const v = +range.value;
      out.textContent = v >= 500 ? '500+' : v;
      range.style.setProperty('--fill', ((v - range.min) / (range.max - range.min) * 100) + '%');
    };
    range.addEventListener('input', paint); paint();

    const compose = () => {
      const d = new FormData(form);
      return [
        `Ciao Erika e Riccardo,`, ``,
        `vorrei informazioni per: ${d.get('tipo')}`,
        d.get('data') ? `Data indicativa: ${d.get('data')}` : '',
        `Numero di ospiti: ${out.textContent}`, ``,
        d.get('messaggio') || '', ``,
        `${d.get('nome')}`, d.get('email'), d.get('telefono') || ''
      ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
    };
    const validate = () => {
      let ok = true;
      ['f-nome', 'f-email'].forEach(id => {
        const f = document.getElementById(id), bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
        f.parentElement.classList.toggle('is-error', bad); if (bad && ok) f.focus(); if (bad) ok = false;
      });
      const pv = form.privacy; pv.closest('.check').classList.toggle('is-error', !pv.checked);
      if (!pv.checked) ok = false;
      note.textContent = ok ? '' : 'Compilate i campi obbligatori e accettate l’informativa, grazie.';
      return ok;
    };
    $$('input, textarea', form).forEach(i => i.addEventListener('input', () => i.parentElement.classList.remove('is-error')));
    form.privacy.addEventListener('change', () => form.privacy.closest('.check').classList.remove('is-error'));

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate()) return;
      const tipo = new FormData(form).get('tipo');
      location.href = `mailto:erika@erikamorgera.it?cc=riccardo@erikamorgera.it&subject=${encodeURIComponent('Richiesta dal sito · ' + tipo)}&body=${encodeURIComponent(compose())}`;
      note.textContent = 'Grazie! Si sta aprendo la vostra app di posta con il messaggio pronto da inviare.';
    });
    $('[data-wa]', form).addEventListener('click', () => {
      if (!validate()) return;
      window.open(`https://wa.me/393885833027?text=${encodeURIComponent(compose())}`, '_blank', 'noopener');
    });
  }

  /* ---------------------------------------------------------
     CURSOR + MAGNETIC
     --------------------------------------------------------- */
  const cursor = $('.cursor');
  function bindCursor(root = document) {
    if (!fine || !cursor) return;
    $$('a, button, [data-cursor], label, input[type="range"]', root).forEach(el => {
      if (el.__cur) return; el.__cur = true;
      el.addEventListener('mouseenter', () => {
        const lab = el.dataset.cursor;
        cursor.classList.add(lab ? 'is-view' : 'is-hover');
        if (lab) $('.cursor__label', cursor).textContent = lab;
      });
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-view', 'is-hover'));
    });
  }
  if (fine && cursor && !reduce) {
    const dot = $('.cursor__dot'), ring = $('.cursor__ring');
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate3d(${mx}px,${my}px,0)`; cursor.classList.remove('is-hidden'); }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
    const loop = () => { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(loop); };
    loop();
    bindCursor();

    $$('.magnetic').forEach(el => {
      const inner = el.querySelector('span');
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2), y = (e.clientY - r.top - r.height / 2);
        el.style.transform = `translate(${x * .18}px, ${y * .3}px)`;
        if (inner) inner.style.transform = `translate(${x * .1}px, ${y * .15}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)';
        el.style.transform = ''; if (inner) inner.style.transform = '';
        setTimeout(() => el.style.transition = '', 700);
      });
    });
  } else if (cursor) cursor.remove();

  /* render gallery after cursor helpers exist */
  renderGrid(0);

  /* ---------------------------------------------------------
     MISC
     --------------------------------------------------------- */
  $$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
  $$('[data-privacy]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    alert('Titolare del trattamento: INFINITY EVENTI srl, Via Oslavia 12, 00195 Roma, P.IVA 14344731006.\nI dati inviati tramite il form vengono utilizzati esclusivamente per rispondere alla richiesta.\nPer informazioni: erika@erikamorgera.it');
  }));
})();
