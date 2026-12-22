/* Murzendi: bozza Mockly. JS vanilla, nessuna dipendenza. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const NUMERO = '393770882035';

  /* ---------- dati (volantino e Instagram di Murzendi) ---------- */
  const TAGLIO = [
    ['Margherita', 2.4, 'Pomodoro, mozzarella, olio evo. Latte, glutine'],
    ['4 formaggi', 2.9, 'Glutine, latte'],
    ['Prosciutto cotto e funghi trifolati', 2.9, 'Glutine, latte, solfiti'],
    ['Mortadella, crema di pecorino', 2.9, 'Glutine, latte, pistacchio'],
    ['Melanzane fritte, zucchine fritte', 2.9, 'Glutine, latte'],
    ['Tonno e cipolle caramellate', 2.9, 'Glutine, latte, pesce'],
    ['Würstel, patatine fritte', 2.9, 'Glutine, soia, latte'],
    ['Salsiccia secca, crema pecorino', 2.9, 'Glutine, latte, solfiti'],
    ['Zucchine fritte e mortadella', 2.9, 'Glutine, latte'],
    ['Pomodori secchi, acciughe, capperi, olive nere, rucola', 3.4, 'Glutine, latte, pesce'],
    ['Prosciutto crudo, rucola, scaglie di grana', 3.4, 'Glutine, latte, solfiti'],
    ['Capricciosa', 3.4, 'Glutine, latte, solfiti'],
    ['Guanciale, scaglie di grana, cipolla caramellata', 3.4, 'Glutine, latte, solfiti'],
    ['Pizza speciale del giorno', 3.8, 'Chiedi gli allergeni'],
  ];
  const TONDE = [
    ['Margherita', 6, 'Pomodoro, mozzarella fior di latte, basilico fresco', 'glutine, latte'],
    ['Marinara', 5.5, 'Pomodoro, aglio, origano, basilico', 'glutine'],
    ['Napoli', 8, 'Pomodoro, mozzarella, acciughe, capperi, origano', 'glutine, latte, pesce'],
    ['Romana', 8, 'Pomodoro, mozzarella, acciughe, origano', 'glutine, latte, pesce'],
    ['Diavola', 8.5, 'Pomodoro, mozzarella, salame piccante', 'glutine, latte'],
    ['Quattro formaggi', 9, 'Mozzarella e formaggi secondo disponibilità', 'glutine, latte'],
    ['Capricciosa', 9.5, 'Pomodoro, mozzarella, prosciutto cotto, funghi, carciofi, olive', 'glutine, latte'],
    ['Prosciutto e funghi', 8.5, 'Pomodoro, mozzarella, prosciutto cotto, funghi', 'glutine, latte'],
    ['Vegetariana', 9, 'Pomodoro, mozzarella, verdure miste di stagione', 'glutine, latte'],
    ['Würstel e patatine', 8.5, 'Mozzarella, würstel, patatine', 'glutine, latte'],
    ['Pizza della settimana', 12, 'La proposta della settimana', 'chiedi allo staff'],
  ];
  const STUZZICHI = [
    ['Patatine fritte', 3, '', 'fritte'], ['Patatine a rondella speziate', 3.5, '', 'rondelle'],
    ['Patatine cheddar e cipolla croccante', 4.5, '', 'cheddar'], ['Box fritti', 4, '3 arancini, 3 mozzarelline, 3 melanzane e provola', 'box'],
  ];
  const BIBITE = [['Acqua 0,5 l', 1, 'acqua'], ['Acqua gassata 0,5 l', 1.3, 'gassata'], ['Bibite in lattina 33 cl', 2.5, 'lattina'], ['Birra 33 cl', 3, 'birra']];

  /* ---------- disegni ---------- */
  const fetta = (f, b) => `<path d="M-22 0q8-20 30-10t14 14q-20 14-44-4z" fill="${f}" stroke="${b}" stroke-width="3"/>`;
  const tondo = (r, f, b, w = 3) => `<circle r="${r}" fill="${f}" stroke="${b}" stroke-width="${w}"/>`;
  const GUSTI = {
    'prosciutto crudo': fetta('#c4534e', '#f4d2c4'), 'guanciale': fetta('#e79c8c', '#fff1df'),
    'mortadella': tondo(19, '#eda6a0', '#d88782') + '<circle cx="-6" cy="-3" r="3" fill="#fff"/><circle cx="7" cy="6" r="3" fill="#fff"/>',
    'prosciutto cotto': fetta('#f2a9a6', '#c96a6d'), 'salsiccia secca': tondo(15, '#7e2a1f', '#4e150f') + '<circle cx="-4" cy="-2" r="3" fill="#e9b9a0"/>',
    'olive': tondo(9, 'none', '#24161c', 8), 'cipolle caramellate': '<path d="M-18 4q18-24 36 0M-10 12q10-14 20 0" fill="none" stroke="#7b3357" stroke-width="6" stroke-linecap="round"/>',
    'pomodori secchi': '<ellipse rx="19" ry="12" fill="#8f1e16" stroke="#5c0f0c" stroke-width="3"/>',
    'funghi trifolati': '<path d="M-17 2q0-20 17-20t17 20h-11v14h-12V2z" fill="#dcc29a" stroke="#8a6b44" stroke-width="3"/>',
    'crema pecorino': '<path d="M-20 0q6-16 20-5t20 2q-6 18-20 9t-20-6z" fill="#fff6d8" stroke="#d9c58a" stroke-width="2"/>',
    'würstel': tondo(13, '#dd7451', '#a94a2f', 4), 'patate fritte': '<path d="M-16 10 10-14M-4 16 18 2" stroke="#eba91f" stroke-width="8" stroke-linecap="round"/>',
    'rucola': '<path d="M-24 6q10-6 12-16 6 9 14-4 2 12 22 8-18 20-48 12z" fill="#3f7a2c"/>',
    'capperi': '<g fill="#6f7d2c" stroke="#47521a" stroke-width="2"><circle cx="-9" cy="4" r="7"/><circle cx="8" cy="7" r="6"/><circle cx="3" cy="-9" r="7"/></g>',
    'acciughe': '<path d="M-24 6Q0-14 24-4" fill="none" stroke="#5b3520" stroke-width="9" stroke-linecap="round"/>',
    'tonno': '<path d="M-18-4 0-16 18-2 8 14-12 12z" fill="#d9b49a" stroke="#a87e66" stroke-width="3"/>',
    'grana padano': '<path d="M-18 8 2-16 20 9z" fill="#fbe29a" stroke="#c99f3f" stroke-width="3"/>',
    'melanzane fritte': tondo(17, '#e8d7a4', '#4d2350', 7), 'zucchine fritte': tondo(16, '#e6e3a2', '#4c7a2a', 5) + '<circle r="4" fill="#c9c87a"/>',
  };
  const bottiglia = (tappo, etichetta) => `<path d="M14 4h12v12q9 7 9 17v32q0 5-5 5H10q-5 0-5-5V33q0-10 9-17z" fill="#e6f4f8" stroke="#3b1408" stroke-width="2.5"/><path d="M5 38h30v18H5z" fill="${etichetta}"/><path d="M13 1h14v6H13z" fill="${tappo}" stroke="#3b1408" stroke-width="2"/>`;
  const VETRI = {
    acqua: bottiglia('#2f7fc1', '#2f7fc1'), gassata: bottiglia('#2c7a2c', '#2c7a2c') + '<g fill="#fff" stroke="#3b1408"><circle cx="14" cy="30" r="2"/><circle cx="24" cy="24" r="2.5"/><circle cx="25" cy="64" r="2"/></g>',
    lattina: '<rect x="7" y="14" width="26" height="54" rx="5" fill="#b3261a" stroke="#3b1408" stroke-width="2.5"/><path d="M9 14h22M9 68h22" stroke="#e9e4dc" stroke-width="4"/><path d="M7 46q13-12 26-6" fill="none" stroke="#fff3cc" stroke-width="6"/>',
    birra: '<path d="M7 16h26l-4 54H11z" fill="#f0a21c" stroke="#3b1408" stroke-width="2.5"/><path d="M6 19q-2-12 8-10 5-8 13-2 10-3 7 11z" fill="#fff" stroke="#3b1408" stroke-width="2.5"/>',
  };
  const icona = (t) => `<svg viewBox="0 0 40 72" aria-hidden="true">${VETRI[t]}</svg>`;

  const euro = (n) => n.toFixed(2).replace('.', ',') + ' €';

  /* ---------- ordine ---------- */
  const carrello = new Map(); // nome -> { p (null = al banco), q }
  const quanti = (n) => carrello.get(n)?.q || 0;
  function metti(nome, p, d) {
    const v = carrello.get(nome) || { p, q: 0 };
    v.q = Math.min(30, v.q + d);
    v.q > 0 ? carrello.set(nome, v) : carrello.delete(nome);
    aggiorna();
  }
  const pezzi = () => [...carrello.values()].reduce((a, v) => a + v.q, 0);
  const totale = () => {
    const t = euro([...carrello.values()].reduce((a, v) => a + v.q * (v.p || 0), 0));
    if (![...carrello.values()].some((v) => v.p === null)) return t;
    return [...carrello.values()].every((v) => v.p === null) ? 'del dolce, al banco' : `${t} + dolce`;
  };

  /* ---------- selettori ---------- */
  // Al taglio: la teglia a pezzi
  $('[data-teglia]').innerHTML = [...new Set(TAGLIO.map((x) => x[1]))].map((prezzo) => `<h3>${euro(prezzo)}</h3><div class="teglia">${TAGLIO.map(([n, p, a], i) => (p !== prezzo ? '' : `<div class="pezzo" data-n="Al taglio: ${n}">
    <button class="prendi" data-piu="${i}" aria-label="Prendi ${n}, ${euro(p)}. ${a}">${n}<small>${a}</small></button>
    <button class="meno" data-meno="Al taglio: ${n}" aria-label="Togli ${n}" hidden>−</button><span class="bollo" hidden></span></div>`)).join('')}</div>`).join('');
  $('[data-teglia]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-piu]');
    if (b) metti('Al taglio: ' + TAGLIO[b.dataset.piu][0], TAGLIO[b.dataset.piu][1], 1);
  });
  $('[data-allergeni]').addEventListener('click', (e) => {
    const on = $('[data-teglia]').classList.toggle('con-allergeni');
    e.target.setAttribute('aria-pressed', on);
    e.target.textContent = on ? 'Nascondi gli allergeni' : 'Mostra gli allergeni';
  });

  // Componi: un pezzo di teglia rettangolare diviso in 2 o 3 fasce
  let parti = [null, null];
  const prezzoComp = () => (parti.length === 2 ? 2.9 : 3.4);
  const fascia = (i, n) => [-142 + i * 284 / n, 284 / n];
  $('[data-tagli]').innerHTML = [2, 3].map((n) => `<button class="pill" data-parti="${n}"><svg viewBox="-12 -12 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="-8" y="-11" width="16" height="22" rx="3"/>${Array.from({ length: n - 1 }, (_, i) => `<path d="M-8 ${-11 + (i + 1) * 22 / n}H8"/>`).join('')}</g></svg>${n} gusti, ${euro(n === 2 ? 2.9 : 3.4)}</button>`).join('');
  $('[data-gusti]').innerHTML = Object.entries(GUSTI).map(([n, g]) => `<button data-gusto="${n}"><svg viewBox="-24 -24 48 48" aria-hidden="true">${g}</svg>${n}</button>`).join('');
  const disco = $('[data-disco]');
  function disegnaDisco(nuovo = -1) {
    const n = parti.length, libero = parti.indexOf(null);
    disco.innerHTML = '<rect x="-120" y="-160" width="240" height="320" rx="34" fill="#e2a754"/><g fill="#9a5620" opacity=".75"><ellipse cx="-82" cy="-152" rx="13" ry="5"/><ellipse cx="40" cy="152" rx="17" ry="5"/><ellipse cx="111" cy="-60" rx="5" ry="15"/><ellipse cx="-111" cy="84" rx="5" ry="12"/><ellipse cx="64" cy="-151" rx="7" ry="4"/></g><rect x="-102" y="-142" width="204" height="284" rx="16" fill="#c4361d"/><g fill="#fbeec4"><circle cx="-52" cy="-92" r="38"/><circle cx="44" cy="-70" r="46"/><circle cx="-30" cy="12" r="50"/><circle cx="50" cy="52" r="36"/><circle cx="-48" cy="98" r="34"/><circle cx="34" cy="106" r="28"/></g>' +
      parti.map((g, i) => {
        const [y, alto] = fascia(i, n);
        let h = `<rect x="-102" y="${y}" width="204" height="${alto}" fill="${!g && i === libero ? '#fff3' : 'transparent'}"/>`;
        if (g) {
          for (let k = 0; k < 8; k++) {
            const x = -72 + (k % 4) * 46 + (k > 3 ? 12 : 0), giu = y + alto * (k > 3 ? 0.72 : 0.3) + ((k * 7) % 11) - 5;
            h += `<g transform="translate(${x} ${giu}) rotate(${k * 71}) scale(.85)"><g class="${i === nuovo ? 'cade' : ''}" style="animation-delay:${k * 50}ms">${GUSTI[g]}</g></g>`;
          }
        } else {
          h += `<circle cy="${y + alto / 2}" r="22" fill="#fff3cc"/><text y="${y + alto / 2 + 11}" text-anchor="middle" font-size="32" font-weight="800" fill="#3b1408">${i + 1}</text>`;
        }
        return `<g data-settore="${i}"${g ? ` role="button" tabindex="0" aria-label="Togli ${g}"` : ''}>${h}</g>`;
      }).join('') +
      parti.slice(1).map((_, i) => `<path d="M-120 ${fascia(i + 1, n)[0]}H120" stroke="#3b1408" stroke-width="5" pointer-events="none"/>`).join('');
    const pieno = libero < 0;
    $('[data-riassunto]').textContent = parti.some(Boolean) ? parti.filter(Boolean).join(' + ') : `Scegli ${n} gusti qui sotto`;
    $('[data-fatta]').disabled = !pieno;
    const mancano = parti.filter((x) => !x).length;
    $('[data-fatta]').textContent = pieno ? `Aggiungi, ${euro(prezzoComp())}` : `Ancora ${mancano} ${mancano === 1 ? 'gusto' : 'gusti'}`;
    $$('[data-gusto]').forEach((b) => b.setAttribute('aria-pressed', parti.includes(b.dataset.gusto)));
    $$('[data-parti]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.parti === n));
  }
  const fase = (f) => $$('[data-fase]').forEach((el) => { el.hidden = el.dataset.fase !== f; });
  $('#m-componi').addEventListener('click', (e) => {
    const t = e.target.closest('[data-parti],[data-gusto],[data-settore],[data-fatta],[data-ancora]');
    if (!t) return;
    const d = t.dataset;
    if (d.parti) {
      parti = Array.from({ length: +d.parti }, (_, i) => parti[i] || null);
      disegnaDisco();
    } else if (d.gusto) {
      let i = parti.indexOf(d.gusto);
      if (i >= 0) { parti[i] = null; disegnaDisco(); return; }
      i = parti.indexOf(null);
      if (i < 0) i = parti.length - 1;
      parti[i] = d.gusto;
      disegnaDisco(i);
    } else if (d.settore !== undefined && parti[d.settore]) {
      parti[d.settore] = null;
      disegnaDisco();
    } else if (t.hasAttribute('data-fatta')) {
      const nome = `Pizzetta a ${parti.length === 2 ? 'due' : 'tre'} gusti: ${parti.join(', ')}`;
      const p = prezzoComp();
      parti = parti.map(() => null);
      disegnaDisco();
      metti(nome, p, 1);
      fase('fatto');
      $('#p-taglio').scrollIntoView();
      $('.fatto').focus({ preventScroll: true });
    } else if (t.hasAttribute('data-ancora')) {
      fase('scegli');
      $('#p-taglio').scrollIntoView();
    }
  });
  disco.addEventListener('keydown', (e) => {
    const s = e.target.closest('[data-settore]');
    if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); parti[s.dataset.settore] = null; disegnaDisco(); }
  });

  // Tonde: la lista con gli ingredienti
  $('[data-tonde]').innerHTML = TONDE.map(([n, p, ing, a], i) => `<li><div><b>${n}</b><small>${ing}. Allergeni: ${a}.</small><span class="pr">${euro(p)}</span></div>
    <div class="qta" data-n="Tonda: ${n}"><button class="meno" data-meno="Tonda: ${n}" aria-label="Togli ${n}" hidden>−</button><output></output><button class="meno piu" data-piu="${i}" aria-label="Aggiungi ${n}">+</button></div></li>`).join('');
  $('[data-tonde]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-piu]');
    if (b) metti('Tonda: ' + TONDE[b.dataset.piu][0], TONDE[b.dataset.piu][1], 1);
  });

  // Stuzzicherie: il cartoccio si riempie
  $('[data-stuzzichi]').innerHTML = STUZZICHI.map(([n, p, d], i) => `<li><div><b>${n}</b>${d ? `<small>${d}</small>` : ''}<span class="pr">${euro(p)}</span></div>
    <div class="qta" data-n="${n}"><button class="meno" data-meno="${n}" aria-label="Togli ${n}" hidden>−</button><output></output><button class="meno piu" data-piu="${i}" aria-label="Aggiungi ${n}">+</button></div></li>`).join('');
  $('[data-stuzzichi]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-piu]');
    if (b) metti(STUZZICHI[b.dataset.piu][0], STUZZICHI[b.dataset.piu][1], 1);
  });
  const PEZZI = {
    fritte: '<rect x="-5" y="-38" width="10" height="62" rx="3" fill="#f6b92b" stroke="#a9701a" stroke-width="2"/>',
    rondelle: '<circle r="19" fill="#f2c14e" stroke="#a9701a" stroke-width="3"/><g fill="#b3261a"><circle cx="-6" cy="-4" r="2.5"/><circle cx="7" cy="3" r="2.5"/></g>',
    cheddar: '<circle r="19" fill="#f28c1b" stroke="#a9501a" stroke-width="3"/><path d="M-10-6l8 4M2 6l9 2M-6 9l6-3" stroke="#6b2f0c" stroke-width="3"/>',
    box: '<circle r="22" fill="#d9801f" stroke="#8a4a12" stroke-width="3"/><g fill="#f6c25a"><circle cx="-7" cy="-7" r="3"/><circle cx="8" cy="-2" r="3"/><circle cx="-2" cy="9" r="3"/></g>',
  };
  let vecchi = 0;
  function disegnaCartoccio() {
    const dentro = STUZZICHI.flatMap(([n, , , k]) => Array(Math.min(quanti(n), 6) * (k === 'fritte' ? 4 : 2)).fill(k)).slice(0, 36);
    $('[data-cartoccio]').toggleAttribute('hidden', !dentro.length);
    $('[data-cartoccio]').innerHTML = dentro.map((k, i) => `<g transform="translate(${((i * 47) % 130) - 65} ${-22 - ((i * 23) % 62)}) rotate(${((i * 37) % 60) - 30})"><g class="${i >= vecchi ? 'cade' : ''}">${PEZZI[k]}</g></g>`).join('') +
      '<path d="M-90-30Q0-6 90-30L8 124q-8 8-16 0z" fill="#fff3cc" stroke="#3b1408" stroke-width="4" stroke-linejoin="round"/><path d="M-62 14Q0 30 62 14M-38 56Q0 66 38 56" fill="none" stroke="#b3261a" stroke-width="7"/>';
    vecchi = dentro.length;
  }

  // Dolce
  const DOLCE = 'Dolce della settimana';
  $('[data-dolce]').innerHTML = `<div class="qta duo" data-n="${DOLCE}"><button class="meno" data-meno="${DOLCE}" aria-label="Togli un dolce" hidden>−</button><output></output><button class="btn" data-piu-dolce>Mettilo nell'ordine</button></div>`;
  $('[data-piu-dolce]').addEventListener('click', () => metti(DOLCE, null, 1));

  // Bibite: si propongono nell'ordine, quando c'è già qualcosa da mangiare
  const frigo = $('[data-frigo]');
  frigo.innerHTML = BIBITE.map(([n, p, t], i) => `<div class="bibita" data-n="${n}"><button class="prendi" data-bevi="${i}" aria-label="Aggiungi ${n}, ${euro(p)}">${icona(t)}<b>${n}</b><span class="pr">${euro(p)}</span></button><button class="meno" data-meno="${n}" aria-label="Togli ${n}" hidden>−</button><span class="bollo" hidden></span></div>`).join('');
  frigo.addEventListener('click', (e) => {
    const b = e.target.closest('[data-bevi]');
    if (b) metti(BIBITE[b.dataset.bevi][0], BIBITE[b.dataset.bevi][1], 1);
  });

  // togli: vale ovunque
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-meno]');
    if (b) metti(b.dataset.meno, 0, -1);
    const p = e.target.closest('[data-riga-piu]');
    if (p) metti(p.dataset.rigaPiu, 0, 1);
  });

  function aggiorna() {
    $('#bere').hidden = !carrello.size;
    $$('.pezzo,.bibita,.qta').forEach((el) => {
      const q = quanti(el.dataset.n);
      el.classList.toggle('preso', q > 0);
      $('[data-meno]', el).hidden = !q;
      const o = $('output', el);
      if (o) o.textContent = q || '';
      const bollo = $('.bollo', el);
      if (bollo) { bollo.hidden = !q; bollo.textContent = q; }
    });
    $('#righe').innerHTML = carrello.size
      ? [...carrello].map(([n, v]) => `<li><span>${v.q} × ${n}</span><span>${v.p === null ? '3,50 / 4 €' : euro(v.p * v.q)}</span><button data-meno="${n}" aria-label="Uno in meno: ${n}">−</button><button data-riga-piu="${n}" aria-label="Uno in più: ${n}">+</button></li>`).join('') + `<li class="tot"><span>Totale</span><span>${totale()}</span></li>`
      : '<li class="vuoto">Ancora niente. Scegli dal menu, oppure prenota solo il tavolo.</li>';
    $('[data-conto]').textContent = pezzi() ? `Ordine ${pezzi()}` : 'Ordina';
    disegnaCartoccio();
  }

  /* ---------- menu: una riga aperta alla volta ---------- */
  $$('#banco details').forEach((d) => {
    $('summary', d).addEventListener('click', () => setTimeout(() => {
      if (!d.open) return;
      // chiudendo la riga sopra, quella toccata può finire fuori schermo
      const { top } = d.getBoundingClientRect();
      if (top < 70 || top > innerHeight * 0.6) d.scrollIntoView();
    }, 0));
  });
  $$('[data-modo]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-modo]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    $('#m-pronte').hidden = b.dataset.modo !== 'pronte';
    $('#m-componi').hidden = b.dataset.modo !== 'componi';
    if (b.dataset.modo === 'componi') { fase('scegli'); disegnaDisco(); }
  }));
  $('[data-tavolo]').addEventListener('click', () => {
    const f = $('#invio');
    f.elements.come.value = 'tavolo';
    f.dispatchEvent(new Event('change'));
    $('#ordine').scrollIntoView();
  });

  /* ---------- le foto che scorrono ---------- */
  const FOTO = [
    ["teglia-patate-guanciale", "Pizza in teglia con patate e guanciale"],
    ["tonda-02", "Pizza tonda di Murzendi"],
    ["banco-01", "Pizza tonda appena fatta, al banco"],
    ["teglia-salumi", "Pizza in teglia ai tre salumi"],
    ["pizza-alici", "Pizza tonda di Murzendi con alici e olive"],
    ["banco-02", "Pizza tonda appena fatta, al banco"],
    ["tonda-04", "Pizza tonda di Murzendi"],
    ["teglia-zucchine-alici", "Pizza in teglia con zucchine e alici"],
    ["pizza-salamino", "Pizza tonda di Murzendi con salamino e basilico"],
    ["banco-04", "Pizza in teglia con patate"],
    ["tonda-01", "Pizza tonda di Murzendi"],
    ["banco-03", "Pizza tonda appena fatta, al banco"],
    ["pizza-pomodori-secchi", "Pizza tonda di Murzendi con pomodori secchi"],
    ["banco-05", "Pizza tonda appena fatta, al banco"],
    ["tonda-03", "Pizza tonda di Murzendi"],
    ["pizza-broccoli", "Pizza tonda di Murzendi bianca con broccoli"],
    ["banco-06", "Pizza tonda appena fatta, al banco"],
    ["tonda-05", "Pizza tonda di Murzendi"],
    ["locale", "L'interno del locale"],
    ["banco-07", "Pizza tonda appena fatta, al banco"],
    ["tonda-06", "Pizza tonda di Murzendi"],
    ["pizza-tonno-basilico", "Pizza tonda di Murzendi con tonno e basilico"],
    ["banco-08", "Pizza tonda appena fatta, al banco"],
    ["tonda-07", "Pizza tonda di Murzendi"],
    ["gigante", "Pizza gigante margherita nella scatola"],
    ["banco-09", "Pizza tonda appena fatta, al banco"],
    ["tonda-08", "Pizza tonda di Murzendi"],
    ["banco-10", "Pizza tonda appena fatta, al banco"],
  ];
  const nastro = $('#foto');
  nastro.innerHTML = FOTO.map(([n, alt]) => `<img src="foto/${n}.webp" alt="${alt}" loading="lazy" decoding="async">`).join('');
  // parte da una foto in mezzo, così ce ne sono da entrambi i lati
  nastro.scrollLeft = nastro.children[3].offsetLeft - nastro.firstElementChild.offsetLeft;
  $$('[data-nastro]').forEach((b) => b.addEventListener('click', () => nastro.scrollBy({ left: b.dataset.nastro * nastro.firstElementChild.offsetWidth })));

  /* ---------- il muro di foto in apertura ---------- */
  const MURO = [
    ['teglia-salumi', 'tonda-02', 'banco-09', 'pizza-salamino'],
    ['banco-01', 'teglia-patate-guanciale', 'tonda-04', 'banco-10'],
    ['tonda-05', 'banco-02', 'teglia-zucchine-alici', 'tonda-07'],
    ['banco-04', 'tonda-03', 'tonda-01', 'banco-06'],
    ['tonda-08', 'banco-05', 'tonda-06', 'banco-03'],
  ];
  // ogni colonna è doppia: così lo scorrimento non ha stacchi
  $('.muro').innerHTML = MURO.map((c) => `<div class="fila">${[...c, ...c].map((n) => `<img src="foto/${n}.webp" width="720" height="960" alt="" loading="lazy" decoding="async">`).join('')}</div>`).join('');
  $('[data-ferma]').addEventListener('click', (e) => {
    const fermo = $('.hero').classList.toggle('fermo');
    e.currentTarget.setAttribute('aria-pressed', fermo);
  });

  new IntersectionObserver(([e]) => document.body.classList.toggle('in-cima', e.isIntersecting), { rootMargin: '-70px 0px 0px' }).observe($('.hero'));

  /* ---------- orari e invio ---------- */
  const OPEN = 18 * 60, CLOSE = 21 * 60 + 30;
  const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  // Calendario natalizio pubblicato da Murzendi: eccezioni alla settimana normale.
  const SPECIALI = { '2026-12-21': true, '2026-12-22': true, '2026-12-23': true, '2026-12-24': false, '2026-12-25': false, '2026-12-26': true, '2026-12-27': true, '2026-12-28': true, '2026-12-29': true, '2026-12-30': true, '2026-12-31': false, '2027-01-01': false };
  const chiave = (d) => d.toISOString().slice(0, 10);
  function roma() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { data: new Date(Date.UTC(+p.year, p.month - 1, +p.day)), min: +p.hour * 60 + +p.minute };
  }
  const apre = (d) => SPECIALI[chiave(d)] ?? d.getUTCDay() !== 1;
  function oraAttuale() {
    const { data, min } = roma(), oggi = apre(data);
    let parola = 'Chiuso', testo = 'ora';
    if (oggi && min >= OPEN && min < CLOSE) { parola = 'Aperto'; testo = 'ora, fino alle 21:30'; }
    else if (oggi && min < OPEN) testo = 'ora, apre stasera alle 18:00';
    else for (let i = 1; i <= 8; i++) {
      const d = new Date(+data + i * 864e5);
      if (apre(d)) { testo = `ora, riapre ${i === 1 ? 'domani' : GIORNI[d.getUTCDay()]} alle 18:00`; break; }
    }
    $('[data-stato-parola]').textContent = parola;
    $('[data-stato-testo]').textContent = testo;
    $('#stato').classList.toggle('chiuso', parola === 'Chiuso');
    if (chiave(data) >= $('#feste').dataset.fino) $('#feste').hidden = true;
  }
  const form = $('#invio'), f = form.elements;
  (function giorni() {
    const { data, min } = roma();
    for (let i = 0, n = 0; i < 21 && n < 10; i++) {
      const d = new Date(+data + i * 864e5);
      if (!apre(d) || (i === 0 && min >= 21 * 60 - 15)) continue;
      const fmt = (o) => new Intl.DateTimeFormat('it-IT', { ...o, timeZone: 'UTC' }).format(d);
      const opt = new Option((i === 0 ? 'Oggi, ' : i === 1 ? 'Domani, ' : '') + fmt({ weekday: 'short', day: 'numeric', month: 'short' }), chiave(d));
      opt.dataset.lungo = fmt({ weekday: 'long', day: 'numeric', month: 'long' });
      f.giorno.add(opt);
      n++;
    }
  })();
  form.addEventListener('change', () => {
    $('[data-persone]').hidden = f.come.value !== 'tavolo';
    const { data, min } = roma();
    [...f.ora.options].slice(1).forEach((o) => {
      const [h, m] = o.value.split(':').map(Number);
      o.disabled = f.giorno.value === chiave(data) && h * 60 + m < min + 15;
    });
    if (f.ora.selectedOptions[0].disabled) f.ora.value = '';
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const tavolo = f.come.value === 'tavolo', errore = $('[data-errore]');
    const nome = f.nome.value.trim();
    const manca = !tavolo && !carrello.size ? [null, 'Scegli prima qualcosa dal menu.']
      : !f.giorno.value ? [f.giorno, 'Scegli il giorno.']
      : !f.ora.value ? [f.ora, 'Scegli l\'ora.']
      : tavolo && !(+f.persone.value >= 1 && +f.persone.value <= 20) ? [f.persone, 'Indica da 1 a 20 persone.']
      : !nome ? [f.nome, 'Scrivi il tuo nome.'] : null;
    errore.textContent = manca ? manca[1] : '';
    if (manca) { manca[0]?.focus(); return; }
    const quando = `${f.giorno.selectedOptions[0].dataset.lungo} alle ${f.ora.value}`;
    const n = +f.persone.value;
    let t = tavolo ? `Buonasera, vorrei prenotare un tavolo per ${n} ${n === 1 ? 'persona' : 'persone'}, ${quando}, a nome ${nome}.`
      : `Buonasera, vorrei ordinare da portare via per ${quando}, a nome ${nome}.`;
    if (carrello.size) t += '\n' + [...carrello].map(([x, v]) => `- ${v.q} × ${x}`).join('\n') + `\nTotale indicativo: ${totale()}`;
    window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  });

  /* ---------- menu a tutto schermo ---------- */
  const velo = $('#velo'), apri = $('[data-apri]');
  const dietro = $$('main,.hero,.testa,.bozza,footer');
  function menu(on, fuoco = true) {
    velo.hidden = !on;
    apri.setAttribute('aria-expanded', on);
    document.documentElement.classList.toggle('fermo', on);
    dietro.forEach((el) => { el.inert = on; });
    if (fuoco) (on ? $('[data-chiudi]') : apri).focus();
  }
  apri.addEventListener('click', () => menu(true));
  $('[data-chiudi]').addEventListener('click', () => menu(false));
  velo.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false, false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !velo.hidden) menu(false); });

  disegnaDisco();
  aggiorna();
  oraAttuale();
  setInterval(oraAttuale, 30000);
})();
