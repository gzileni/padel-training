(function () {
  'use strict';

  /* Ogni blocco: schema in campo, preparazione, fasi con durata, punti tecnici, errori, varianti. */
  var BLOCKS = [
    {
      title: 'Riscaldamento', videos: [{ id: 'rc2IMLnjxZY', t: 'Riscaldamento per corpo e riflessi' }, { id: 'AFoMI6jGqC4', t: 'Esercizi a otto con il compagno' }], min: 10, zone: 'service',
      you: [200, 570], friend: [200, 230],
      balls: [[215, 545, 240, 290], [185, 255, 160, 510]],
      anim: 'M205 548 L238 300 L205 252 L165 505 L205 548',
      aim: 'Scaldare braccia e gambe e prendere confidenza con la palla, senza fretta.',
      setup: [
        'Tutti e due dentro i quadrati di servizio, uno per metà campo, a 2–3 metri dalla rete.',
        'Una sola palla in gioco; tieni le altre in tasca o vicino alla rete.',
        'Impugnatura continentale già dal primo colpo.'
      ],
      phases: [
        { min: 3, t: 'Mini-padel morbido', d: 'Palleggio dopo il rimbalzo dentro i quadrati di servizio. Colpi corti e accompagnati, la palla deve restare lenta.' },
        { min: 2, t: 'Mini-padel in diagonale', d: 'Stesso palleggio ma solo nei quadrati in diagonale: un minuto a destra e un minuto a sinistra.' },
        { min: 3, t: 'Volée contro volée', d: 'Avanzate fino a un passo dalla rete. Racchetta alta, colpi bloccati davanti al corpo, senza far rimbalzare la palla.' },
        { min: 2, t: 'Volée con split step', d: 'Continuate le volée aggiungendo un piccolo saltello ogni volta che l’amico colpisce.' }
      ],
      cues: ['Racchetta sempre davanti al corpo', 'Split step su ogni colpo dell’amico', 'Respira e resta morbido con il braccio'],
      errors: ['Tirare forte già dai primi scambi', 'Restare a gambe tese', 'Cambiare impugnatura tra diritto e rovescio'],
      easier: 'Nelle volée è concesso un rimbalzo.',
      harder: 'Contate le volée: l’obiettivo sale a 30 di fila.',
      goal: '20 scambi di fila senza errori.', shots: ['diritto', 'rovescio', 'volee']
    },
    {
      title: 'Fondo incrociato', videos: [{ id: 'QtZxXPBFZvA', t: 'Controllo e velocità in due' }, { id: 'L_Il5yGy8iM', t: 'Velocità e gioco di gambe in coppia' }], min: 15, zone: 'diag',
      you: [300, 730], friend: [100, 70],
      balls: [[290, 708, 120, 180], [110, 92, 280, 620]],
      anim: 'M292 708 L118 185 L106 92 L282 622 L292 708',
      aim: 'Costruire un diritto e un rovescio affidabili da fondo campo, la base di ogni scambio.',
      setup: [
        'Tutti e due a 1,5–2 metri dal vetro di fondo, sul lato destro: vi guardate in diagonale.',
        'Tenete 6 palle a fondo campo per riprendere subito dopo un errore.',
        'Per la fase con bersaglio: un asciugamano o un cono a 2 metri dal vetro dell’amico.'
      ],
      phases: [
        { min: 4, t: 'Lato destro, palleggio', d: 'Diritto e rovescio a ritmo medio, solo in diagonale. La palla deve rimbalzare prima del vetro.' },
        { min: 3, t: 'Lato destro, con bersaglio', d: 'Mirate al bersaglio vicino al vetro dell’amico. Un punto per ogni palla che rimbalza a meno di un metro dal bersaglio.' },
        { min: 4, t: 'Lato sinistro, palleggio', d: 'Spostatevi entrambi sul lato sinistro e ripetete il palleggio in diagonale.' },
        { min: 3, t: 'Lato sinistro, con bersaglio', d: 'Stesso gioco del bersaglio sul lato sinistro.' },
        { min: 1, t: 'Pausa acqua', d: 'Acqua e due respiri. Dite ad alta voce il record di scambi.' }
      ],
      cues: ['Spalle girate appena capisci il lato', 'Apertura corta, impatto davanti', 'Piccoli passi per sistemarti prima del colpo', 'Dopo il colpo torna al centro della tua metà'],
      errors: ['Aprire lungo come nel tennis', 'Colpire con i piedi fermi', 'Mandare la palla sul vetro dell’amico dopo il rimbalzo con troppa forza'],
      easier: 'Si può giocare anche la palla che ha toccato il vetro.',
      harder: 'Alternate un colpo profondo e uno corto, a metà campo.',
      goal: '15 scambi senza errori, per ciascun lato.', shots: ['diritto', 'rovescio']
    },
    {
      title: 'Uscite di parete', videos: [{ id: 'XOPb3RbjZiQ', t: 'Volée, vetro di fondo e pallonetto in due' }], min: 15, zone: 'diag',
      you: [255, 712], friend: [110, 250],
      balls: [[118, 272, 300, 680], [302, 694, 330, 782], [330, 782, 300, 712], [245, 690, 120, 225]],
      bounces: [[300, 684]],
      anim: 'M118 272 L300 684 L330 782 L270 714 L120 230',
      aim: 'Imparare a leggere il rimbalzo sul vetro di fondo e a colpire la palla mentre torna.',
      setup: [
        'Tu a 2 metri dal vetro di fondo, lato destro.',
        'L’amico a metà campo dall’altra parte con un cesto o almeno 6 palle: le manda lente e profonde.',
        'Nella prima fase non serve la racchetta.'
      ],
      phases: [
        { min: 3, t: 'Leggere il vetro, senza racchetta', d: 'L’amico lancia la palla profonda. Tu la lasci rimbalzare, sbattere sul vetro e la prendi con la mano all’altezza della vita, girato di profilo.' },
        { min: 4, t: 'Uscita di diritto', d: 'Ora con la racchetta: palla profonda sul diritto, ti giri di profilo verso il vetro e la rimandi a metà campo.' },
        { min: 4, t: 'Cambio ruoli', d: 'Ora manda tu le palle e l’amico esegue le uscite.' },
        { min: 4, t: 'Doppio vetro', d: 'Palle che toccano il vetro di fondo e poi quello laterale. Ogni 2 minuti scambiatevi i ruoli.' }
      ],
      cues: ['Girati di profilo appena vedi la palla profonda', 'Lascia che la palla scenda: aspettala', 'Tieni 1,5–2 metri dal vetro', 'Colpisci davanti al corpo, poi torna avanti'],
      errors: ['Stare attaccati al vetro', 'Colpire la palla mentre sale', 'Restare di fronte al vetro invece che di profilo'],
      easier: 'L’amico lancia la palla con la mano invece di colpirla.',
      harder: 'Palle più veloci e uscite anche di rovescio.',
      goal: '7 uscite su 10 che tornano nel campo dell’amico.', shots: ['parete', 'pallonetto']
    },
    {
      title: 'Rete contro fondo', videos: [{ id: 'zKeg_oHR3aY', t: 'Allenare la bandeja' }], min: 20, zone: 'diag',
      you: [272, 490], friend: [100, 70],
      balls: [[112, 92, 325, 600], [290, 600, 125, 170]],
      moves: [[280, 512, 300, 575]],
      anim: 'M112 92 L300 592 L125 172',
      aim: 'Tenere la rete: volée profonde sulle palle basse e bandeja sui pallonetti.',
      setup: [
        'Tu a 2 metri dalla rete, lato destro. L’amico a fondo campo in diagonale.',
        'Il cesto delle palle sta dalla parte dell’amico: è lui che alimenta il gioco.',
        'Prima di iniziare ripassa la bandeja: profilo, racchetta alta, impatto davanti.'
      ],
      phases: [
        { min: 5, t: 'Volée profonde', d: 'L’amico manda palle basse e medie. Tu rispondi con volée profonde in diagonale, verso il suo vetro.' },
        { min: 5, t: 'Bandeja', d: 'L’amico alterna pallonetti medi. Tu fai la bandeja e dopo ogni colpo torni avanti di due passi.' },
        { min: 5, t: 'Cambio ruoli', d: 'Ora sei tu a fondo campo: mandi palle basse e pallonetti, l’amico gioca volée e bandeja.' },
        { min: 5, t: 'Situazione libera', d: 'Chi è a fondo sceglie volée, pallonetto o chiquita. Chi è a rete decide: volée, bandeja oppure smash se il pallonetto è corto.' }
      ],
      cues: ['Racchetta alta, all’altezza del viso', 'Sul pallonetto: profilo e passi laterali indietro', 'Dopo la bandeja torna subito avanti', 'Volée bloccata, senza caricare'],
      errors: ['Smashare pallonetti profondi', 'Restare a metà campo dopo la bandeja', 'Volée tirate forte che rimbalzano sul vetro'],
      easier: 'I pallonetti vengono lanciati con la mano.',
      harder: 'Chi è a fondo inserisce chiquite ai piedi di chi è a rete.',
      goal: 'Restare a rete per 10 colpi di fila.', shots: ['volee', 'bandeja', 'pallonetto', 'chiquita', 'smash']
    },
    {
      title: 'Servizio e risposta', min: 10, zone: 'diag', serviceBox: true,
      you: [305, 722], friend: [100, 90],
      balls: [[292, 700, 120, 252], [112, 232, 104, 118], [90, 110, 300, 755]],
      bounces: [[116, 244]],
      anim: 'M292 700 L116 244 L104 118 L300 752',
      aim: 'Iniziare il punto con un servizio sicuro e una risposta che tolga la rete a chi serve.',
      setup: [
        'Chi serve sta dietro la linea di servizio, lato destro. Chi risponde a circa 1 metro dal vetro di fondo, in diagonale.',
        'Ognuno ha 10 palle per il proprio turno di servizio.',
        'Regole: rimbalzo dietro la linea, impatto sotto la vita, palla nel quadrato in diagonale.'
      ],
      phases: [
        { min: 3, t: 'Servizi lato destro', d: '10 servizi, alternando un bersaglio vicino al vetro di fondo e uno al centro del quadrato.' },
        { min: 2, t: 'Servizio e risposta', d: 'Dopo il servizio sali verso la rete. L’amico risponde con un pallonetto profondo o con una palla bassa ai piedi.' },
        { min: 3, t: 'Cambio ruoli', d: 'Ora serve l’amico e rispondi tu.' },
        { min: 2, t: 'Lato sinistro', d: '5 servizi a testa dal lato sinistro, con risposta.' }
      ],
      cues: ['Fai rimbalzare la palla davanti a te', 'Gamba avanti, colpo accompagnato', 'Finisci il gesto, poi sali a rete', 'In risposta: prima la profondità, poi la velocità'],
      errors: ['Servire forte cercando l’ace', 'Partire verso la rete prima di finire il gesto', 'Rispondere forte su chi è già a rete'],
      easier: 'Servizio senza bersaglio, conta solo che entri.',
      harder: 'Chi risponde deve mettere la palla oltre la linea di servizio dell’altro.',
      goal: '8 servizi su 10 dentro, 6 risposte su 10 in campo.', shots: ['servizio', 'pallonetto', 'chiquita']
    },
    {
      title: 'Gioco a punti', min: 15, zone: 'diag',
      you: [305, 732], friend: [120, 300],
      balls: [[290, 708, 95, 90]],
      moves: [[318, 708, 300, 530]],
      anim: 'M290 708 L95 92',
      aim: 'Mettere insieme tutto in una partita vera, sulla metà campo in diagonale.',
      setup: [
        'Si gioca solo sulla metà diagonale: la palla fuori dalla zona è punto perso.',
        'Servizio regolare; si cambia chi serve ogni 2 punti.',
        'Regola bonus: il punto vinto dopo aver preso la rete con un pallonetto vale doppio.'
      ],
      phases: [
        { min: 7, t: 'Primo set a 11', d: 'Partita a 11 punti sul lato destro. Chi serve va a rete, chi risponde cerca di prendergliela con il pallonetto.' },
        { min: 1, t: 'Cambio lato', d: 'Acqua e passaggio al lato sinistro.' },
        { min: 7, t: 'Secondo set a 11', d: 'Stesso formato sul lato sinistro, con la regola bonus attiva.' }
      ],
      cues: ['Quando sei a rete restaci', 'Dal fondo usa il pallonetto per cambiare il gioco', 'Pazienza: si vince sbagliando meno', 'Dopo ogni punto torna in posizione di attesa'],
      errors: ['Cercare il colpo vincente da fondo campo', 'Smash su palle profonde', 'Fermarsi a guardare il proprio colpo'],
      easier: 'Il punto si gioca solo dopo 3 scambi “di riscaldamento”.',
      harder: 'Chi è a rete non può fare smash: solo volée e bandeja.',
      goal: '2 set da 11 punti, cambiando lato tra un set e l’altro.', shots: ['servizio', 'pallonetto', 'bandeja', 'volee']
    },
    {
      title: 'Defaticamento', min: 5, zone: null,
      aim: 'Far scendere i battiti e allungare i muscoli più usati nel padel.',
      setup: ['Raccogliete le palle.', 'Mettetevi in un angolo del campo, vicino al vetro per appoggiarvi.'],
      phases: [
        { min: 2, t: 'Palleggio lento', d: 'Mini-padel morbidissimo nei quadrati di servizio, respirando con calma.' },
        { min: 3, t: 'Stretching', d: '20–30 secondi per ogni esercizio, senza molleggiare: spalle, avambraccio e polso, quadricipiti, polpacci.' }
      ],
      stretch: [
        ['Spalle', 'braccio teso sul petto, tiralo con l’altra mano'],
        ['Avambraccio e polso', 'braccio teso, palmo in fuori, tira le dita indietro'],
        ['Quadricipiti', 'in piedi, porta il tallone al gluteo'],
        ['Polpacci', 'piede indietro, tallone a terra, spingi contro il vetro']
      ],
      cues: ['Movimenti lenti', 'Nessun dolore, solo tensione'],
      errors: ['Saltare il defaticamento quando si è stanchi'],
      easier: '', harder: '',
      goal: 'La prossima volta scegli un tema e raddoppia il tempo di quel blocco.', shots: []
    }
  ];

  var SHOT_NAMES = { diritto: 'Diritto', rovescio: 'Rovescio', volee: 'Volée', pallonetto: 'Pallonetto', chiquita: 'Chiquita', parete: 'Uscita di parete', bandeja: 'Bandeja', vibora: 'Víbora', smash: 'Smash', servizio: 'Servizio' };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function fmt(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ---------- Panoramica ---------- */

  var tl = document.getElementById('timeline');
  BLOCKS.forEach(function (b, i) {
    var a = el('a', { 'class': 'tl-seg', href: '#blocco-' + (i + 1), style: 'flex:' + b.min });
    a.innerHTML = '<b>' + b.min + '′</b><span>' + esc(b.title) + '</span>';
    tl.appendChild(a);
  });

  /* ---------- Blocchi ---------- */

  var flat = []; // tutte le fasi in ordine
  var box = document.getElementById('blocks');
  BLOCKS.forEach(function (b, i) {
    var n = i + 1;
    var art = el('article', { 'class': 'block', id: 'blocco-' + n });
    var court = b.zone
      ? '<div class="court">' + window.PadelCourt(b, 'Schema del blocco ' + n + ', ' + b.title) + '</div>'
      : '<div class="court big-min" aria-hidden="true"><span>5′</span></div>';
    var start = 0;
    var phasesHtml = b.phases.map(function (ph, k) {
      var idx = flat.length;
      flat.push({ block: i, phase: k, min: ph.min, title: ph.t, desc: ph.d, from: start });
      var row = '<li class="phase" data-idx="' + idx + '">' +
        '<span class="ph-time">' + fmt(start * 60).replace(/^0/, '') + '–' + fmt((start + ph.min) * 60).replace(/^0/, '') + '</span>' +
        '<div><h4>' + esc(ph.t) + ' <span class="ph-min">' + ph.min + ' min</span></h4><p>' + esc(ph.d) + '</p></div>' +
        '<button type="button" class="ph-go" data-idx="' + idx + '" aria-label="Avvia il timer da: ' + esc(ph.t) + '">Avvia da qui</button></li>';
      start += ph.min;
      return row;
    }).join('');

    var h = '<div class="block-side">' + court + '</div><div class="block-main">';
    h += '<div class="drill-meta"><span class="eyebrow" style="margin:0">Blocco ' + n + ' di ' + BLOCKS.length + '</span><span class="min">' + b.min + ' min</span></div>';
    h += '<h2>' + esc(b.title) + '</h2>';
    h += '<p class="lead">' + esc(b.aim) + '</p>';
    h += '<div class="goal"><b>Obiettivo</b>' + esc(b.goal) + '</div>';
    h += '<h3 class="sub">Preparazione</h3><ul class="checks">' + b.setup.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    h += '<h3 class="sub">Fasi, minuto per minuto</h3><ol class="phases">' + phasesHtml + '</ol>';
    if (b.stretch) {
      h += '<div class="stretch">' + b.stretch.map(function (x) { return '<div><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</div>'; }).join('') + '</div>';
    }
    h += '<div class="two">';
    h += '<div class="panel ok"><h3 class="sub">Punti tecnici</h3><ul>' + b.cues.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="panel ko"><h3 class="sub">Errori da evitare</h3><ul>' + b.errors.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    h += '</div>';
    if (b.easier || b.harder) {
      h += '<div class="two">';
      h += '<div class="panel"><h3 class="sub">Più facile</h3><p>' + esc(b.easier) + '</p></div>';
      h += '<div class="panel"><h3 class="sub">Più difficile</h3><p>' + esc(b.harder) + '</p></div>';
      h += '</div>';
    }
    if (b.shots.length) {
      h += '<div class="chips"><span class="chip-label">Ripassa i colpi:</span>' + b.shots.map(function (k) {
        return '<a class="chip" href="index.html#colpo-' + k + '">' + esc(SHOT_NAMES[k]) + '</a>';
      }).join('') + '</div>';
    }
    if (b.videos) {
      h += '<h3 class="sub">Video di esercizi in due</h3><div class="vids">' + b.videos.map(function (v) {
        return '<div><div class="yt" data-id="' + v.id + '" data-title="' + esc(v.t) + '"></div><p class="yt-cap">' + esc(v.t) + ' · YouTube</p></div>';
      }).join('') + '</div>';
    }
    h += '</div>';
    art.innerHTML = h;
    box.appendChild(art);
  });

  /* ---------- Video YouTube caricati al tocco ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('.yt'), function (box) {
    var id = box.getAttribute('data-id');
    var title = box.getAttribute('data-title') || 'Video';
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    var btn = el('button', { type: 'button', 'aria-label': 'Guarda il video: ' + title });
    btn.appendChild(el('img', { src: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', alt: '', loading: 'lazy' }));
    btn.appendChild(el('span', { 'class': 'play', 'aria-hidden': 'true' }));
    btn.addEventListener('click', function () {
      box.innerHTML = '';
      box.appendChild(el('iframe', {
        src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1',
        title: title,
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
        allowfullscreen: ''
      }));
    });
    box.appendChild(btn);
  });

  /* ---------- Timer a fasi ---------- */

  var $ = function (id) { return document.getElementById(id); };
  var st = { i: 0, left: flat[0].min * 60, running: false, end: 0, tick: null, lock: null };

  function paint() {
    var f = flat[st.i], b = BLOCKS[f.block];
    $('tb-block').textContent = 'Blocco ' + (f.block + 1) + ' · ' + b.title;
    $('tb-phase').textContent = f.title;
    $('tb-clock').textContent = fmt(st.left);
    $('tb-bar').style.width = (100 * (1 - st.left / (f.min * 60))) + '%';
    $('tb-start').textContent = st.running ? 'Pausa' : (st.left < f.min * 60 ? 'Riprendi' : 'Avvia');
    var nx = flat[st.i + 1];
    $('tb-next').textContent = nx ? 'Poi: ' + nx.title : 'Ultima fase';
    Array.prototype.forEach.call(document.querySelectorAll('.phase'), function (li) {
      var k = +li.getAttribute('data-idx');
      li.classList.toggle('now', k === st.i);
      li.classList.toggle('done', k < st.i);
    });
  }

  function beep() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      [0, 0.35, 0.7].forEach(function (t) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.25);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3);
      });
    } catch (e) { /* audio non disponibile */ }
    try { if (navigator.vibrate) navigator.vibrate([250, 120, 250, 120, 250]); } catch (e) { /* niente vibrazione */ }
  }

  function wake(on) {
    try {
      if (on && 'wakeLock' in navigator && !st.lock) {
        navigator.wakeLock.request('screen').then(function (l) { st.lock = l; }).catch(function () {});
      } else if (!on && st.lock) { st.lock.release(); st.lock = null; }
    } catch (e) { /* wake lock non disponibile */ }
  }

  function stop() { st.running = false; clearInterval(st.tick); wake(false); }

  function start() {
    st.running = true;
    st.end = Date.now() + st.left * 1000;
    clearInterval(st.tick);
    st.tick = setInterval(loop, 250);
    wake(true);
  }

  function goTo(i, run, scroll) {
    st.i = i;
    st.left = flat[i].min * 60;
    if (run) start();
    paint();
    if (scroll) {
      var li = document.querySelector('.phase[data-idx="' + i + '"]');
      if (li) li.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function loop() {
    st.left = (st.end - Date.now()) / 1000;
    if (st.left <= 0) {
      beep();
      if (st.i < flat.length - 1) {
        $('tb-status').textContent = 'Ora: ' + flat[st.i + 1].title;
        goTo(st.i + 1, true, true);
        return;
      }
      st.left = 0; stop();
      $('tb-status').textContent = 'Sessione finita. Bravi!';
    }
    paint();
  }

  $('tb-start').addEventListener('click', function () {
    if (st.running) { stop(); $('tb-status').textContent = 'In pausa'; }
    else { start(); $('tb-status').textContent = ''; }
    paint();
  });
  $('tb-prev').addEventListener('click', function () { if (st.i > 0) goTo(st.i - 1, st.running, true); });
  $('tb-skip').addEventListener('click', function () { if (st.i < flat.length - 1) goTo(st.i + 1, st.running, true); });
  $('start-all').addEventListener('click', function () { goTo(0, true, true); });
  Array.prototype.forEach.call(document.querySelectorAll('.ph-go'), function (b) {
    b.addEventListener('click', function () { goTo(+b.getAttribute('data-idx'), true, false); });
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && st.running) { st.lock = null; wake(true); }
  });
  paint();
})();
