/* Murzendi: bozza Mockly. JS vanilla, nessuna dipendenza. */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- misure delle barre fisse ---------- */
  const testa = $('#testa');
  const cassa = $('#cassa');
  function misura() {
    if (testa) root.style.setProperty('--top', testa.offsetHeight + 'px');
    if (cassa) root.style.setProperty('--cassa-h', cassa.offsetHeight + 'px');
  }
  misura();
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(misura);
    if (testa) ro.observe(testa);
    if (cassa) ro.observe(cassa);
  }
  window.addEventListener('resize', misura);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(misura);

  /* ---------- orari reali (Google Maps + Instagram) ---------- */
  const OPEN = 18 * 60;
  const CLOSE = 21 * 60 + 30;
  const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const SIGLE = ['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'];
  // Calendario natalizio pubblicato da Murzendi: eccezioni alla settimana normale.
  const SPECIALI = {
    '2026-12-21': true, '2026-12-22': true, '2026-12-23': true,
    '2026-12-24': false, '2026-12-25': false,
    '2026-12-26': true, '2026-12-27': true, '2026-12-28': true, '2026-12-29': true, '2026-12-30': true,
    '2026-12-31': false, '2027-01-01': false
  };
  const pad = (n) => String(n).padStart(2, '0');
  const key = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

  function romeNow() {
    const parts = new Intl.DateTimeFormat('it-IT', {
      timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date());
    const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
    return {
      date: new Date(Date.UTC(+p.year, +p.month - 1, +p.day)),
      minutes: +p.hour * 60 + +p.minute,
      txt: `${SIGLE[new Date(Date.UTC(+p.year, +p.month - 1, +p.day)).getUTCDay()]} ${p.day}.${p.month}.${p.year} ${p.hour}:${p.minute}`
    };
  }
  const isOpenDay = (d) => {
    const k = key(d);
    return k in SPECIALI ? SPECIALI[k] : d.getUTCDay() !== 1; // lunedì chiuso
  };

  function stato() {
    const now = romeNow();
    const open = isOpenDay(now.date);
    if (open && now.minutes >= OPEN && now.minutes < CLOSE) return { aperto: true, parola: 'Aperto', testo: 'ora, fino alle 21:30' };
    if (open && now.minutes < OPEN) return { aperto: false, parola: 'Chiuso', testo: 'ora, apre stasera alle 18:00' };
    for (let i = 1; i <= 8; i++) {
      const d = new Date(now.date.getTime() + i * 864e5);
      if (isOpenDay(d)) return { aperto: false, parola: 'Chiuso', testo: `ora, riapre ${i === 1 ? 'domani' : GIORNI[d.getUTCDay()]} alle 18:00` };
    }
    return { aperto: false, parola: 'Chiuso', testo: 'ora' };
  }

  function aggiorna() {
    const s = stato();
    $$('[data-stato-parola]').forEach((el) => { el.textContent = s.parola; });
    $$('[data-stato-testo]').forEach((el) => { el.textContent = s.testo; });
    const el = $('#stato');
    if (el) { el.classList.toggle('is-open', s.aperto); el.classList.toggle('is-closed', !s.aperto); }
    root.classList.toggle('is-open', s.aperto);
    root.classList.toggle('is-closed', !s.aperto);
    const now = romeNow();
    $$('[data-ora]').forEach((x) => { x.textContent = now.txt; });
    const g = String(now.date.getUTCDay());
    $$('#settimana li').forEach((li) => {
      if (li.dataset.giorno === g) li.setAttribute('aria-current', 'date');
      else li.removeAttribute('aria-current');
    });
    const feste = $('#feste');
    if (feste && key(now.date) >= feste.dataset.fino) feste.hidden = true;
  }
  aggiorna();
  setInterval(aggiorna, 30 * 1000);

  /* ---------- apertura: il nastro esce dalla stampante ---------- */
  function fineStampa() {
    if (!root.classList.contains('stampa')) return;
    root.classList.remove('stampa');
    window.removeEventListener('wheel', fineStampa);
    window.removeEventListener('touchstart', fineStampa);
    window.removeEventListener('keydown', fineStampa);
    window.removeEventListener('pointerdown', fineStampa);
  }
  if (root.classList.contains('stampa')) {
    const nastro = $('.nastro');
    if (nastro) nastro.addEventListener('animationend', (e) => { if (e.animationName === 'esce') fineStampa(); });
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => window.addEventListener(t, fineStampa, { passive: true }));
  }

  /* ---------- foto: sviluppo a mezzatinta + pannello desktop ---------- */
  const io = 'IntersectionObserver' in window;
  const pannello = $$('.cornice .foto');
  let attuale = -1;
  function mostraFoto(n) {
    if (n === attuale || !pannello.length) return;
    const prima = attuale;
    attuale = n;
    pannello.forEach((f) => {
      const i = +f.dataset.foto;
      f.classList.toggle('is-on', i === n);
      if (i === prima) {
        f.classList.add('is-leaving');
        setTimeout(() => { if (+f.dataset.foto !== attuale) f.classList.remove('is-leaving'); }, 1400);
      }
      if (i === n) f.classList.remove('is-leaving');
    });
  }
  mostraFoto(0);

  if (io) {
    const inline = $$('.foto--riga');
    const ioFoto = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-on'); ioFoto.unobserve(e.target); } });
    }, { threshold: 0.35 });
    inline.forEach((f) => ioFoto.observe(f));

    const ioBlocchi = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) mostraFoto(+e.target.dataset.foto); });
    }, { rootMargin: '-40% 0px -50% 0px' });
    $$('.blocco[data-foto]').forEach((b) => ioBlocchi.observe(b));

    const ioTimbri = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); ioTimbri.unobserve(e.target); } });
    }, { threshold: 0.8 });
    $$('[data-timbro]').forEach((t) => ioTimbri.observe(t));

    // voce di navigazione corrente
    const nav = $$('.testa__nav a');
    const sezioni = ['menu', 'prenota', 'orari', 'dove'].map((id) => document.getElementById(id));
    const ioNav = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        nav.forEach((a) => {
          if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sezioni.forEach((s) => s && ioNav.observe(s));
  } else {
    $$('.foto').forEach((f) => f.classList.add('is-on'));
    $$('[data-timbro]').forEach((t) => t.classList.add('is-in'));
  }

  /* ---------- la comanda: segni a penna e totale ---------- */
  const NUMERO = '393770882035';
  const righe = $$('.riga[data-id]');
  const stato_ = new Map(); // id -> quantità
  const MAX = 20;
  const eur = (c) => `${Math.floor(c / 100)},${pad(c % 100)} €`;
  const NS = 'http://www.w3.org/2000/svg';

  function segni(n, ultimoNuovo) {
    if (n <= 0) return null;
    const gruppi = Math.ceil(n / 5);
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${gruppi * 40} 32`);
    svg.setAttribute('width', gruppi * 40);
    svg.setAttribute('height', 32);
    svg.setAttribute('aria-hidden', 'true');
    for (let g = 0; g < gruppi; g++) {
      const k = Math.min(5, n - g * 5);
      const x0 = g * 40 + 4;
      for (let i = 0; i < Math.min(k, 4); i++) {
        const x = x0 + i * 8, j = (g * 4 + i) % 3 - 1; // leggera irregolarità a mano
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', `M${x + j * .4} 3 L${x + 1 - j * .6} 29`);
        if (ultimoNuovo && g === gruppi - 1 && i === k - 1) p.setAttribute('class', 'nuovo');
        svg.appendChild(p);
      }
      if (k === 5) {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', `M${x0 - 3} 22 L${x0 + 33} 8`);
        if (ultimoNuovo && g === gruppi - 1) p.setAttribute('class', 'nuovo');
        svg.appendChild(p);
      }
    }
    return svg;
  }

  function messaggio() {
    const voci = [];
    let tot = 0, cond = false;
    righe.forEach((r) => {
      const n = stato_.get(r.dataset.id) || 0;
      if (!n) return;
      voci.push(`${n} × ${r.dataset.nome}`);
      tot += n * +r.dataset.p;
      if (r.dataset.cond) cond = true;
    });
    let t = 'Buonasera, vorrei ordinare:\n' + voci.map((v) => '- ' + v).join('\n') + `\nTotale indicativo: ${eur(tot)}`;
    if (cond) t += '\nGusti per le pizzette condite: ';
    return t;
  }

  function aggiornaConto(daId, nuovo) {
    let tot = 0, voci = 0, pezzi = 0;
    const lista = $('[data-lista]');
    if (lista) lista.textContent = '';
    righe.forEach((r) => {
      const n = stato_.get(r.dataset.id) || 0;
      const conta = $('.segna__conta', r);
      const meno = $('.segna__meno', r);
      const sr = $('.segna__sr', r);
      const piu = $('.segna__piu', r);
      r.classList.toggle('is-segnata', n > 0);
      meno.hidden = n === 0;
      if (daId === r.dataset.id || conta.childElementCount === 0 && n > 0) {
        conta.textContent = '';
        const s = n > 0 ? segni(n, daId === r.dataset.id && nuovo) : null;
        if (s) conta.appendChild(s);
      }
      sr.textContent = n > 0 ? `Segnate: ${n}` : '';
      piu.disabled = n >= MAX;
      piu.setAttribute('aria-label', `Aggiungi ${r.dataset.nome}${n ? `, ora ${n}` : ''}`);
      meno.setAttribute('aria-label', `Togli ${r.dataset.nome}, ora ${n}`);
      if (n > 0) {
        tot += n * +r.dataset.p; voci += 1; pezzi += n;
        if (lista) {
          const li = document.createElement('li');
          li.innerHTML = '<span class="q"></span><span class="n"></span><span class="p"></span>';
          $('.q', li).textContent = n + '×';
          $('.n', li).textContent = r.dataset.nome;
          $('.p', li).textContent = eur(n * +r.dataset.p);
          lista.appendChild(li);
        }
      }
    });
    const href = pezzi ? `https://wa.me/${NUMERO}?text=${encodeURIComponent(messaggio())}` : `https://wa.me/${NUMERO}`;
    $$('[data-invia]').forEach((a) => { a.href = href; });
    $$('[data-tot]').forEach((el) => { el.textContent = eur(tot); });
    $$('[data-n]').forEach((el) => { el.textContent = pezzi; });
    $$('[data-vuoto]').forEach((el) => { el.hidden = pezzi > 0; });
    $$('[data-azzera]').forEach((el) => { el.hidden = pezzi === 0; });
    $$('[data-cassa-vuota]').forEach((el) => { el.hidden = pezzi > 0; });
    $$('[data-cassa-piena]').forEach((el) => { el.hidden = pezzi === 0; });
    $$('[data-cassa-riga]').forEach((el) => { el.hidden = pezzi === 0; });
    $$('[data-vuoto-tasto]').forEach((el) => { el.hidden = pezzi > 0; });
    aggiornaNota();
    misura();
  }

  const menu = $('#menu');
  if (menu) {
    menu.addEventListener('click', (e) => {
      const b = e.target.closest('.segna__btn');
      if (!b) return;
      const r = b.closest('.riga[data-id]');
      if (!r) return;
      const id = r.dataset.id;
      const n = stato_.get(id) || 0;
      const nuovo = b.classList.contains('segna__piu') ? Math.min(MAX, n + 1) : Math.max(0, n - 1);
      stato_.set(id, nuovo);
      aggiornaConto(id, nuovo > n);
      if (nuovo === 0 && b.classList.contains('segna__meno')) $('.segna__piu', r).focus();
    });
  }
  $$('[data-azzera]').forEach((b) => b.addEventListener('click', () => {
    stato_.clear();
    righe.forEach((r) => { $('.segna__conta', r).textContent = ''; });
    aggiornaConto();
  }));

  /* ---------- prenota: tavolo o asporto, messaggio WhatsApp ---------- */
  const form = $('#prenota-form');
  const selGiorno = form && $('#p-giorno');
  const selOra = form && $('#p-ora');
  const campoPers = form && $('[data-persone]', form);
  const inPers = form && $('#p-persone');
  const nota = form && $('[data-prenota-nota]', form);
  const tipoCorrente = () => (form && form.elements.tipo.value) || 'tavolo';

  function riempiGiorni() {
    const now = romeNow();
    const ultima = 21 * 60; // ultimo orario scelto: 21:00
    selGiorno.length = 1;
    for (let i = 0, n = 0; i < 21 && n < 10; i++) {
      const d = new Date(now.date.getTime() + i * 864e5);
      if (!isOpenDay(d)) continue;
      if (i === 0 && now.minutes >= ultima - 30) continue;
      const o = document.createElement('option');
      o.value = key(d);
      const lab = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(d);
      const corto = new Intl.DateTimeFormat('it-IT', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(d);
      o.textContent = (i === 0 ? 'Oggi · ' : i === 1 ? 'Domani · ' : '') + corto;
      o.dataset.label = lab;
      selGiorno.appendChild(o);
      n++;
    }
  }
  function filtraOre() {
    const now = romeNow();
    const oggi = selGiorno.value === key(now.date);
    Array.from(selOra.options).forEach((o, i) => {
      if (!i) return;
      const [h, m] = o.value ? o.value.split(':').map(Number) : o.textContent.split(':').map(Number);
      o.disabled = oggi && h * 60 + m < now.minutes + 15;
    });
    if (selOra.selectedOptions[0] && selOra.selectedOptions[0].disabled) selOra.value = '';
  }
  function aggiornaNota() {
    if (!form) return;
    const asporto = tipoCorrente() === 'asporto';
    campoPers.hidden = asporto;
    inPers.required = !asporto;
    nota.hidden = !asporto;
    if (!asporto) return;
    let pezzi = 0, tot = 0;
    righe.forEach((r) => { const n = stato_.get(r.dataset.id) || 0; pezzi += n; tot += n * +r.dataset.p; });
    nota.textContent = pezzi
      ? `Nel messaggio c'è anche la tua comanda: ${pezzi} ${pezzi === 1 ? 'pezzo' : 'pezzi'}, ${eur(tot)}.`
      : 'Hai già scelto cosa? Tocca il «+» nel menu: lo aggiungiamo al messaggio.';
  }
  if (form) {
    riempiGiorni();
    selGiorno.addEventListener('change', filtraOre);
    form.addEventListener('change', (e) => { if (e.target.name === 'tipo') aggiornaNota(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const quando = `${selGiorno.selectedOptions[0].dataset.label} alle ${selOra.value}`;
      const nome = form.elements.nome.value.trim();
      let t;
      if (tipoCorrente() === 'asporto') {
        t = `Buonasera, vorrei ordinare da portare via per ${quando}, a nome ${nome}.`;
        const voci = [];
        let tot = 0;
        righe.forEach((r) => { const n = stato_.get(r.dataset.id) || 0; if (n) { voci.push(`- ${n} × ${r.dataset.nome}`); tot += n * +r.dataset.p; } });
        if (voci.length) t += '\n' + voci.join('\n') + `\nTotale indicativo: ${eur(tot)}`;
      } else {
        const n = +inPers.value;
        t = `Buonasera, vorrei prenotare un tavolo per ${n} ${n === 1 ? 'persona' : 'persone'}, ${quando}, a nome ${nome}.`;
      }
      window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
    });
    filtraOre();
  }
  aggiornaConto();
})();
