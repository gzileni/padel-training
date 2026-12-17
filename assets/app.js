(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Data ---------- */

  var SHOTS = [
    {
      id: 'diritto', name: 'Diritto', tags: ['fondo'],
      when: 'la palla rimbalza dal tuo lato del diritto (a destra, se sei destro), a fondo o a metà campo.',
      chips: ['Impatto: davanti, all’altezza della vita', 'Apertura: corta', 'Effetto: piatto o leggero taglio'],
      steps: [
        'Gira le spalle appena vedi che la palla arriva sul diritto.',
        'Porta la racchetta indietro corta, all’altezza della palla.',
        'Colpisci davanti al piede sinistro, con il peso che va in avanti.',
        'Finisci il gesto verso l’obiettivo, non sopra la spalla come nel tennis.'
      ],
      error: 'Aprire lungo come nel tennis: la palla esce, oppure arriva troppo forte al vetro e torna comoda all’avversario.',
      train: 'blocchi 1, 2 e 6',
      video: { id: 'YawHc7Cv8us', cap: 'Il diritto nel padel' }
    },
    {
      id: 'rovescio', name: 'Rovescio', tags: ['fondo'],
      when: 'la palla rimbalza dal lato del rovescio (a sinistra, se sei destro).',
      chips: ['Impatto: davanti al piede destro', 'Apertura: corta, con la mano libera', 'Effetto: leggero taglio'],
      steps: [
        'Gira le spalle, con la mano libera sul collo della racchetta che la accompagna indietro.',
        'Piega le gambe e abbassati sulla palla, senza piegare il polso.',
        'Colpisci a una mano davanti al piede destro, con il braccio quasi disteso.',
        'Accompagna verso l’obiettivo e torna in posizione di attesa.'
      ],
      error: 'Guidare il colpo con il gomito e lasciare la palla troppo vicina al corpo: perdi controllo e affatichi il gomito.',
      train: 'blocchi 1, 2 e 6',
      video: { id: 'JMLjbUja3k0', cap: 'Il rovescio nel padel' }
    },
    {
      id: 'volee', name: 'Volée', tags: ['rete'],
      when: 'sei a rete e colpisci la palla al volo, prima che rimbalzi.',
      chips: ['Impatto: davanti, lontano dal corpo', 'Apertura: quasi nulla', 'Effetto: taglio'],
      steps: [
        'Racchetta alta davanti al corpo, con la testa sopra il polso.',
        'Piccola rotazione delle spalle, senza aprire il braccio.',
        'Fai un passo in avanti con il piede opposto e “blocca” la palla davanti a te.',
        'Accompagna poco, mirando in profondità o ai piedi dell’amico.'
      ],
      error: 'Tirare la volée forte: nel padel serve a tenere la rete e a spostare l’avversario, non a chiudere subito il punto.',
      train: 'blocchi 1 e 4',
      video: { id: 'wCAqvaqrnZ4', cap: 'La volée nel padel' }
    },
    {
      id: 'pallonetto', name: 'Pallonetto', tags: ['fondo'],
      when: 'sei a fondo e l’amico è a rete. Lo mandi indietro e prendi tu la rete.',
      chips: ['Impatto: davanti, sotto la palla', 'Apertura: bassa', 'Traiettoria: alta e profonda'],
      steps: [
        'Racchetta bassa, con il piatto un po’ aperto verso il cielo.',
        'Piega le gambe e spingi dal basso verso l’alto.',
        'Accompagna in alto: la palla passa sopra la racchetta tesa dell’amico.',
        'Deve rimbalzare vicino al fondo, così lui deve girarsi e giocarla dal vetro.',
        'Subito dopo, corri verso la rete.'
      ],
      error: 'Pallonetto corto: diventa uno smash facile per chi è a rete.',
      train: 'blocchi 4, 5 e 6',
      video: { id: '3dzag7521pU', cap: 'Il pallonetto nel padel' }
    },
    {
      id: 'chiquita', name: 'Chiquita', tags: ['fondo'],
      when: 'sei a fondo e l’amico è a rete. Lo costringi a colpire dal basso e intanto sali.',
      chips: ['Impatto: davanti', 'Apertura: corta', 'Effetto: taglio, palla lenta'],
      steps: [
        'Prepara come un diritto o un rovescio corto.',
        'Colpisci morbido, con il piatto leggermente aperto.',
        'La palla passa bassa sulla rete e scende ai piedi dell’amico.',
        'Mentre lui è costretto ad alzarla, tu avanzi verso la rete.'
      ],
      error: 'Colpirla veloce o troppo alta: diventa una volée comoda per chi è a rete.',
      train: 'blocchi 4 e 5',
      video: null,
      note: 'Guarda la traiettoria animata della chiquita nella sezione Traiettorie.'
    },
    {
      id: 'parete', name: 'Uscita di parete', tags: ['fondo'],
      when: 'la palla rimbalza nel tuo campo e va a sbattere sul vetro di fondo.',
      chips: ['Distanza dal vetro: 1,5–2 m', 'Impatto: mentre la palla scende', 'Regola d’oro: lasciala venire'],
      steps: [
        'Lascia passare la palla e girati di profilo verso il vetro.',
        'Seguila con i piedi mentre rimbalza sul vetro e torna verso di te.',
        'Aspetta che scenda e colpiscila davanti al corpo, all’altezza della vita.',
        'Rimandala bassa, oppure con un pallonetto profondo.'
      ],
      error: 'Stare attaccati al vetro: la palla ti rimbalza addosso e non hai spazio per colpire.',
      train: 'blocco 3',
      video: { id: 'htIU01CPbE0', cap: 'Giocare con il vetro di fondo' }
    },
    {
      id: 'bandeja', name: 'Bandeja', tags: ['rete', 'alto'],
      when: 'sei a rete e ti arriva un pallonetto non troppo profondo. Serve a restare a rete, non a chiudere il punto.',
      chips: ['Impatto: davanti e a lato, sopra la spalla', 'Apertura: racchetta alta, “a vassoio”', 'Effetto: taglio'],
      steps: [
        'Girati di profilo e vai indietro con passi laterali, sotto la palla.',
        'Racchetta alta dietro la testa, mano libera che indica la palla.',
        'Colpisci davanti e a lato, tagliando la palla dall’alto verso il basso.',
        'Mira all’angolo o in profondità: dopo il vetro la palla deve restare bassa.',
        'Torna subito in avanti, verso la rete.'
      ],
      error: 'Tirarla forte per fare punto: la palla rimbalza alta dal vetro e l’amico la gioca comoda.',
      train: 'blocco 4',
      video: { id: 'GCwsNlN6w2I', cap: 'La bandeja da zero' }
    },
    {
      id: 'vibora', name: 'Víbora', tags: ['rete', 'alto'], level: 'Avanzato',
      when: 'come per la bandeja, ma il pallonetto è più comodo e vuoi mettere più pressione.',
      chips: ['Dopo una bandeja sicura', 'Impatto: più a lato e un po’ più indietro', 'Effetto: laterale, palla veloce'],
      steps: [
        'Stessa preparazione della bandeja, di profilo sotto la palla.',
        'Apertura più ampia: la racchetta parte più dietro la testa.',
        'Colpisci a lato del corpo con un gesto più rapido, tagliando la palla di lato.',
        'Mira al vetro laterale: la palla esce bassa e veloce.'
      ],
      error: 'Provarla prima di avere una bandeja affidabile: aggiungi errori senza nessun vantaggio.',
      train: 'blocco 4, quando la bandeja entra 8 volte su 10',
      video: { id: 'PihyQF3EnHk', cap: 'La tecnica della víbora' }
    },
    {
      id: 'smash', name: 'Smash', tags: ['rete', 'alto'],
      when: 'ti arriva un pallonetto corto e alto, vicino alla rete. Qui puoi chiudere il punto.',
      chips: ['Impatto: il più in alto possibile, davanti', 'Apertura: completa', 'Bersaglio: ai piedi o sul vetro'],
      steps: [
        'Girati di profilo e mettiti sotto la palla, con il braccio libero alto.',
        'Racchetta dietro la schiena, gomito alto.',
        'Colpisci nel punto più alto che riesci a raggiungere, davanti al corpo.',
        'Mira ai piedi dell’amico oppure forte contro il vetro di fondo.'
      ],
      error: 'Smashare da fondo campo o su pallonetti profondi: la palla torna dal vetro e l’amico la gioca comoda. Lì usa la bandeja.',
      train: 'blocchi 4 e 6',
      video: null,
      note: 'Lo smash che fa uscire la palla dal campo (“por 3” e “por 4”) è un livello successivo.'
    },
    {
      id: 'servizio', name: 'Servizio', tags: ['fondo'],
      when: 'all’inizio di ogni punto, sempre in diagonale.',
      chips: ['Impatto: all’altezza della vita o sotto', 'Rimbalzo: dietro la linea di servizio', 'Bersaglio: quadrato in diagonale'],
      steps: [
        'Mettiti dietro la linea di servizio, tra la linea centrale e la parete laterale.',
        'Fai rimbalzare la palla a terra, dietro la linea.',
        'Colpisci dal basso, all’altezza della vita o più in basso, con un leggero taglio.',
        'La palla deve cadere nel quadrato di servizio in diagonale.',
        'Hai due tentativi. Se dopo il rimbalzo la palla tocca la rete metallica, è fallo.'
      ],
      error: 'Servire forte per cercare l’ace: meglio un servizio profondo e lento verso il vetro, e poi salire a rete.',
      train: 'blocchi 5 e 6',
      video: { id: 'zSTsLQQDhMw', cap: 'Servire come i professionisti' }
    }
  ];

  var DRILLS = [
    {
      title: 'Riscaldamento', min: 10, zone: 'service',
      you: [200, 570], friend: [200, 230],
      balls: [[215, 545, 240, 290], [185, 255, 160, 510]],
      anim: 'M205 548 L238 300 L205 252 L165 505 L205 548',
      steps: [
        '5 minuti di palleggio morbido dentro i quadrati di servizio, sempre dopo un rimbalzo.',
        '5 minuti di volée contro volée, tutti e due a un passo dalla rete.',
        'Colpi lenti e controllati: qui non si gioca per vincere.'
      ],
      goal: '20 scambi di fila senza errori.', shots: ['Diritto', 'Rovescio', 'Volée'], log: '20 scambi di fila'
    },
    {
      title: 'Fondo incrociato', min: 15, zone: 'diag',
      you: [300, 730], friend: [100, 70],
      balls: [[290, 708, 120, 180], [110, 92, 280, 620]],
      anim: 'M292 708 L118 185 L106 92 L282 622 L292 708',
      steps: [
        'Tutti e due dietro la linea di servizio, sul lato destro: si gioca solo in diagonale.',
        'Diritto e rovescio a ritmo medio, con la palla che rimbalza prima del vetro.',
        'Dopo 7 minuti spostatevi entrambi sul lato sinistro.'
      ],
      goal: '15 scambi senza errori, per ciascun lato.', shots: ['Diritto', 'Rovescio'], log: '15 scambi per lato'
    },
    {
      title: 'Uscite di parete', min: 15, zone: 'diag',
      you: [255, 712], friend: [110, 250],
      balls: [[118, 272, 300, 680], [302, 694, 330, 782], [330, 782, 300, 712], [245, 690, 120, 225]],
      bounces: [[300, 684]],
      anim: 'M118 272 L300 684 L330 782 L270 714 L120 230',
      steps: [
        'L’amico manda palle lente e profonde nel tuo lato.',
        'Lasci passare la palla: rimbalza, sbatte sul vetro, ti giri di profilo e colpisci mentre scende.',
        'Ogni 5 minuti vi scambiate i ruoli. Nell’ultimo giro provate il doppio vetro (fondo e laterale).'
      ],
      goal: '7 uscite su 10 che tornano nel campo dell’amico.', shots: ['Uscita di parete', 'Pallonetto'], log: '7 su 10'
    },
    {
      title: 'Rete contro fondo', min: 20, zone: 'diag',
      you: [272, 490], friend: [100, 70],
      balls: [[112, 92, 325, 600], [290, 600, 125, 170]],
      moves: [[280, 512, 300, 575]],
      anim: 'M112 92 L300 592 L125 172',
      steps: [
        'Tu a rete, a 2 metri dalla rete. L’amico a fondo campo.',
        'Lui alterna palle basse (tu fai volée) e pallonetti (tu fai bandeja).',
        'Dopo ogni bandeja torni avanti di due passi.',
        'A metà blocco vi scambiate i ruoli.'
      ],
      goal: 'Restare a rete per 10 colpi di fila.', shots: ['Volée', 'Bandeja', 'Pallonetto', 'Chiquita'], log: '10 colpi a rete di fila'
    },
    {
      title: 'Servizio e risposta', min: 10, zone: 'diag', serviceBox: true,
      you: [305, 722], friend: [100, 90],
      balls: [[292, 700, 120, 252], [112, 232, 104, 118], [90, 110, 300, 755]],
      bounces: [[116, 244]],
      anim: 'M292 700 L116 244 L104 118 L300 752',
      steps: [
        'Servi da dietro la linea di servizio, lato destro, verso il quadrato in diagonale.',
        '10 servizi a testa, poi cambiate lato.',
        'Chi risponde prova un pallonetto profondo o una palla bassa ai piedi.'
      ],
      goal: '8 servizi su 10 dentro, 6 risposte su 10 in campo.', shots: ['Servizio', 'Pallonetto', 'Chiquita'], log: '8 servizi su 10 · 6 risposte su 10'
    },
    {
      title: 'Gioco a punti', min: 15, zone: 'diag',
      you: [305, 732], friend: [120, 300],
      balls: [[290, 708, 95, 90]],
      moves: [[318, 708, 300, 530]],
      anim: 'M290 708 L95 92',
      steps: [
        'Partita a 11 punti, solo sulla metà diagonale, con servizio regolare.',
        'Chi serve va a rete; chi risponde prova a conquistarla con il pallonetto.',
        'Bonus: il punto vinto dopo aver preso la rete con un pallonetto vale doppio.'
      ],
      goal: '2 set da 11 punti, cambiando lato tra un set e l’altro.', shots: ['Tutti i colpi'], log: 'set vinti su 2'
    },
    {
      title: 'Defaticamento', min: 5, zone: null,
      steps: [
        '2 minuti di palleggio lento nei quadrati di servizio.',
        'Stretching: 20–30 secondi per ogni zona.',
        'Segna i numeri della sessione nel registro.'
      ],
      stretch: [
        ['Spalle', 'braccio teso sul petto, tiralo con l’altra mano'],
        ['Avambraccio e polso', 'braccio teso, palmo in fuori, tira le dita indietro'],
        ['Quadricipiti', 'in piedi, porta il tallone al gluteo'],
        ['Polpacci', 'piede indietro, tallone a terra, spingi contro il vetro']
      ],
      goal: 'La prossima volta scegli un tema e raddoppia il tempo di quel blocco.', shots: [], log: null
    }
  ];

  /* ---------- Helpers ---------- */

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  /* ---------- Court SVG ---------- */

  var uid = 0;
  function courtSVG(d, label) {
    uid += 1;
    var a = 'ab' + uid, m = 'mv' + uid;
    var s = '<svg viewBox="0 0 400 800" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<defs><marker id="' + a + '" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FFE45C"/></marker>';
    s += '<marker id="' + m + '" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#F4F6F1"/></marker></defs>';
    s += '<rect width="400" height="800" rx="12" fill="#2A6FB8"/>';
    if (d.zone === 'diag') s += '<rect x="0" y="400" width="200" height="400" fill="#0F1B2D" opacity=".45"/><rect x="200" y="0" width="200" height="400" fill="#0F1B2D" opacity=".45"/>';
    if (d.zone === 'service') s += '<rect x="0" y="0" width="400" height="122" fill="#0F1B2D" opacity=".45"/><rect x="0" y="678" width="400" height="122" fill="#0F1B2D" opacity=".45"/>';
    if (d.serviceBox) s += '<rect x="0" y="122" width="200" height="278" fill="#FFE45C" opacity=".18"/>';
    s += '<g stroke="#F4F6F1" stroke-width="3"><line x1="0" y1="122" x2="400" y2="122"/><line x1="0" y1="678" x2="400" y2="678"/><line x1="200" y1="122" x2="200" y2="678"/></g>';
    s += '<g stroke="#BFE3F2" stroke-width="10"><line x1="0" y1="5" x2="400" y2="5"/><line x1="0" y1="795" x2="400" y2="795"/></g>';
    s += '<g stroke="#BFE3F2" stroke-width="8"><line x1="4" y1="0" x2="4" y2="160"/><line x1="396" y1="0" x2="396" y2="160"/><line x1="4" y1="640" x2="4" y2="800"/><line x1="396" y1="640" x2="396" y2="800"/></g>';
    s += '<g stroke="#9DB0C4" stroke-width="4" stroke-dasharray="6 8"><line x1="4" y1="160" x2="4" y2="640"/><line x1="396" y1="160" x2="396" y2="640"/></g>';
    s += '<line x1="0" y1="400" x2="400" y2="400" stroke="#0F1B2D" stroke-width="8"/>';
    (d.balls || []).forEach(function (b) {
      s += '<path d="M' + b[0] + ' ' + b[1] + ' L' + b[2] + ' ' + b[3] + '" stroke="#FFE45C" stroke-width="5" stroke-dasharray="14 10" fill="none" opacity=".85" marker-end="url(#' + a + ')"/>';
    });
    (d.bounces || []).forEach(function (b) {
      s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="10" fill="none" stroke="#FFE45C" stroke-width="4"/>';
    });
    (d.moves || []).forEach(function (b) {
      s += '<path d="M' + b[0] + ' ' + b[1] + ' L' + b[2] + ' ' + b[3] + '" stroke="#F4F6F1" stroke-width="5" fill="none" marker-end="url(#' + m + ')"/>';
    });
    if (d.you) s += '<circle cx="' + d.you[0] + '" cy="' + d.you[1] + '" r="22" fill="#C8E64A" stroke="#0F1B2D" stroke-width="4"/>';
    if (d.friend) s += '<circle cx="' + d.friend[0] + '" cy="' + d.friend[1] + '" r="22" fill="#FF7A3D" stroke="#0F1B2D" stroke-width="4"/>';
    if (d.anim) {
      if (reduceMotion) {
        var p = d.anim.match(/M(\d+) (\d+)/);
        s += '<circle cx="' + p[1] + '" cy="' + p[2] + '" r="10" fill="#FFE45C" stroke="#0F1B2D" stroke-width="3"/>';
      } else {
        s += '<circle r="10" fill="#FFE45C" stroke="#0F1B2D" stroke-width="3"><animateMotion dur="3.2s" repeatCount="indefinite" path="' + d.anim + '"/></circle>';
      }
    }
    s += '</svg>';
    return s;
  }

  /* ---------- YouTube lite embed ---------- */

  function setupYT(box) {
    var id = box.getAttribute('data-id');
    var title = box.getAttribute('data-title') || 'Video';
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    var btn = el('button', { type: 'button', 'aria-label': 'Guarda il video: ' + title });
    var img = el('img', { src: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', alt: '', loading: 'lazy' });
    btn.appendChild(img);
    btn.appendChild(el('span', { 'class': 'play', 'aria-hidden': 'true' }));
    btn.addEventListener('click', function () {
      var f = el('iframe', {
        src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1',
        title: title,
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
        allowfullscreen: ''
      });
      box.innerHTML = '';
      box.appendChild(f);
    });
    box.appendChild(btn);
  }

  /* ---------- Render: hero ---------- */

  var hero = document.getElementById('hero-court');
  if (hero) {
    hero.innerHTML = courtSVG({
      zone: 'diag', you: [300, 730], friend: [100, 70],
      balls: [[290, 708, 120, 180], [110, 92, 280, 620]],
      anim: 'M292 708 L118 185 L106 92 L282 622 L292 708'
    }, 'Campo da padel visto dall’alto: tu e l’amico vi scambiate la palla in diagonale');
  }

  /* ---------- Render: shots ---------- */

  var shotsBox = document.getElementById('shots');
  SHOTS.forEach(function (sh, i) {
    var c = el('article', { 'class': 'card', id: 'colpo-' + sh.id, 'data-tags': sh.tags.join(' ') });
    var h = '<div class="shot-head"><span class="shot-n">Colpo ' + (i + 1) + ' di ' + SHOTS.length + '</span>' +
      (sh.level ? '<span class="chip lvl">' + esc(sh.level) + '</span>' : '') + '</div>';
    h += '<h3>' + esc(sh.name) + '</h3>';
    h += '<p class="when"><b>Quando:</b> ' + esc(sh.when) + '</p>';
    h += '<div class="chips">' + sh.chips.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div>';
    h += '<ol class="steps">' + sh.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    if (sh.note) h += '<p class="when">' + esc(sh.note) + '</p>';
    h += '<div class="warn"><b>Errore tipico</b>' + esc(sh.error) + '</div>';
    if (sh.video) {
      h += '<div class="yt" data-id="' + sh.video.id + '" data-title="' + esc(sh.video.cap) + '"></div>';
      h += '<p class="yt-cap">Video: ' + esc(sh.video.cap) + ' · The Padel School (in inglese)</p>';
    }
    h += '<p class="train"><b>Allenalo:</b> ' + esc(sh.train) + '.</p>';
    c.innerHTML = h;
    shotsBox.appendChild(c);
  });

  var filterBtns = document.querySelectorAll('.filters button');
  Array.prototype.forEach.call(filterBtns, function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      Array.prototype.forEach.call(filterBtns, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      Array.prototype.forEach.call(shotsBox.children, function (card) {
        var tags = card.getAttribute('data-tags').split(' ');
        card.hidden = !(f === 'all' || tags.indexOf(f) !== -1);
      });
    });
  });

  /* ---------- Render: drills ---------- */

  var drillsBox = document.getElementById('drills');
  DRILLS.forEach(function (d, i) {
    var c = el('article', { 'class': 'drill', id: 'blocco-' + (i + 1) });
    var left = '';
    if (d.zone) {
      left = '<div class="court">' + courtSVG(d, 'Schema del blocco ' + (i + 1) + ', ' + d.title) + '</div>';
    } else {
      left = '<div class="court" aria-hidden="true" style="display:grid;place-items:center;aspect-ratio:1/2;background:#0F1B2D;border-radius:12px"><span style="font:700 96px Oswald,Arial,sans-serif;color:#C8E64A">5′</span></div>';
    }
    var r = '<div class="drill-body">';
    r += '<div class="drill-meta"><span class="eyebrow" style="margin:0">Blocco ' + (i + 1) + ' di ' + DRILLS.length + '</span><span class="min">' + d.min + ' min</span></div>';
    r += '<h3>' + esc(d.title) + '</h3>';
    r += '<ol class="steps">' + d.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    if (d.stretch) {
      r += '<div class="stretch">' + d.stretch.map(function (x) { return '<div><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</div>'; }).join('') + '</div>';
    }
    if (d.shots.length) {
      r += '<div class="chips">' + d.shots.map(function (x) {
        var sh = SHOTS.filter(function (s) { return s.name === x; })[0];
        return sh ? '<a class="chip" style="text-decoration:none;color:inherit" href="#colpo-' + sh.id + '">' + esc(x) + '</a>' : '<span class="chip">' + esc(x) + '</span>';
      }).join('') + '</div>';
    }
    r += '<p class="goal"><b>Obiettivo</b>' + esc(d.goal) + '</p>';
    r += '</div>';
    c.innerHTML = left + r;
    drillsBox.appendChild(c);
  });

  /* ---------- Videos ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('.yt'), setupYT);

  /* ---------- Timer ---------- */

  var tState = { i: 0, left: DRILLS[0].min * 60, running: false, end: 0, tick: null, lock: null };
  var $ = function (id) { return document.getElementById(id); };
  var tList = $('t-list');

  DRILLS.forEach(function (d, i) {
    var li = el('li', null, '<b>' + (i + 1) + '. ' + esc(d.title) + '</b><span>' + d.min + ' min</span>');
    tList.appendChild(li);
  });

  function fmt(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function paint() {
    var d = DRILLS[tState.i];
    $('t-index').textContent = 'Blocco ' + (tState.i + 1) + ' di ' + DRILLS.length;
    $('t-name').textContent = d.title;
    $('t-goal').textContent = 'Obiettivo: ' + d.goal;
    $('t-clock').textContent = fmt(tState.left);
    $('t-bar').style.width = (100 * (1 - tState.left / (d.min * 60))) + '%';
    $('t-start').textContent = tState.running ? 'Pausa' : (tState.left < d.min * 60 ? 'Riprendi' : 'Avvia');
    Array.prototype.forEach.call(tList.children, function (li, k) {
      li.className = k < tState.i ? 'done' : (k === tState.i ? 'now' : '');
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
      if (on && 'wakeLock' in navigator && !tState.lock) {
        navigator.wakeLock.request('screen').then(function (l) { tState.lock = l; }).catch(function () {});
      } else if (!on && tState.lock) {
        tState.lock.release(); tState.lock = null;
      }
    } catch (e) { /* wake lock non disponibile */ }
  }

  function stop() {
    tState.running = false;
    clearInterval(tState.tick);
    wake(false);
  }

  function goTo(i, keepRunning) {
    tState.i = i;
    tState.left = DRILLS[i].min * 60;
    if (keepRunning) tState.end = Date.now() + tState.left * 1000;
    paint();
  }

  function loop() {
    tState.left = (tState.end - Date.now()) / 1000;
    if (tState.left <= 0) {
      beep();
      if (tState.i < DRILLS.length - 1) {
        $('t-status').textContent = 'Fine blocco: ora ' + DRILLS[tState.i + 1].title + '.';
        goTo(tState.i + 1, true);
      } else {
        tState.left = 0;
        stop();
        $('t-status').textContent = 'Sessione finita. Segna i tuoi numeri nel registro.';
      }
    }
    paint();
  }

  $('t-start').addEventListener('click', function () {
    if (tState.running) {
      stop();
      $('t-status').textContent = 'In pausa.';
    } else {
      tState.running = true;
      tState.end = Date.now() + tState.left * 1000;
      tState.tick = setInterval(loop, 250);
      wake(true);
      $('t-status').textContent = 'Timer avviato.';
    }
    paint();
  });
  $('t-next').addEventListener('click', function () {
    if (tState.i < DRILLS.length - 1) {
      goTo(tState.i + 1, tState.running);
      $('t-status').textContent = 'Passato a ' + DRILLS[tState.i].title + '.';
    }
  });
  $('t-reset').addEventListener('click', function () {
    stop();
    goTo(0, false);
    $('t-status').textContent = 'Sessione ricominciata.';
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && tState.running) { tState.lock = null; wake(true); }
  });
  paint();

  /* ---------- Log ---------- */

  var KEY = 'padel-registro-v1';
  var store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      $('log-saved').textContent = 'Salvato su questo dispositivo.';
    } catch (e) {
      $('log-saved').textContent = 'Non riesco a salvare su questo browser.';
    }
  }

  var log = $('log');
  log.appendChild(el('div', { 'class': 'log-row head' }, '<span style="text-align:left">Esercizio · obiettivo</span><span>S1</span><span>S2</span><span>S3</span><span>S4</span>'));
  DRILLS.forEach(function (d, i) {
    if (!d.log) return;
    var row = el('div', { 'class': 'log-row' });
    row.appendChild(el('div', { 'class': 'name' }, '<b>' + esc(d.title) + '</b><span>' + esc(d.log) + '</span>'));
    for (var w = 1; w <= 4; w++) {
      var k = 'b' + (i + 1) + 's' + w;
      var inp = el('input', { type: 'text', inputmode: 'numeric', maxlength: '5', 'aria-label': d.title + ', settimana ' + w, 'data-k': k });
      inp.value = store[k] || '';
      inp.addEventListener('input', function (ev) {
        store[ev.target.getAttribute('data-k')] = ev.target.value;
        save();
      });
      row.appendChild(inp);
    }
    log.appendChild(row);
  });
  $('log-clear').addEventListener('click', function () {
    if (!window.confirm('Vuoi cancellare tutti i numeri del registro?')) return;
    store = {};
    save();
    Array.prototype.forEach.call(log.querySelectorAll('input'), function (x) { x.value = ''; });
    $('log-saved').textContent = 'Registro azzerato.';
  });
})();
