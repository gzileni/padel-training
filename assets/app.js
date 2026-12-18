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
      video: { id: 'ej_XlBTr9xM', cap: 'La chiquita: tre esercizi per migliorarla', src: 'YouTube (in italiano)' },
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
      video: { id: 'QSo5wqtCGcg', cap: 'Lo smash piatto' },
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
    hero.innerHTML = window.PadelCourt({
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
      h += '<p class="yt-cap">Video: ' + esc(sh.video.cap) + ' · ' + esc(sh.video.src || 'The Padel School (in inglese)') + '</p>';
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

  /* ---------- Videos ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('.yt'), setupYT);

  /* ---------- Traiettorie ---------- */

  var TRAJ = {
    all: 'Tre colpi dallo stesso punto, contro un avversario a rete. Tocca un colpo per vederlo da solo.',
    drive: 'Diritto: teso, passa circa 20 cm sopra la rete e rimbalza a metà del campo avversario, prima del vetro. Contro chi è a rete è un passante: serve precisione, non forza.',
    lob: 'Pallonetto: sale oltre i 4 metri, supera la racchetta alzata dell’amico e cade a meno di 2 metri dal vetro di fondo. Così lui deve girarsi e tu prendi la rete.',
    chiq: 'Chiquita: lenta, passa a pochi centimetri dalla rete e scende ai piedi dell’amico. Lui deve alzarla e tu intanto avanzi.'
  };
  var tSvg = document.getElementById('traj-svg');
  var tDesc = document.getElementById('traj-desc');
  var tBtns = document.querySelectorAll('#traj-ctrl button');
  Array.prototype.forEach.call(tBtns, function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-s');
      Array.prototype.forEach.call(tBtns, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (tSvg) tSvg.setAttribute('data-show', k);
      if (tDesc) tDesc.textContent = TRAJ[k];
    });
  });

  /* ---------- Anteprima della sessione ---------- */

  var tl = document.getElementById('timeline');
  if (tl && window.PADEL_BLOCKS) {
    window.PADEL_BLOCKS.forEach(function (d, i) {
      var a = el('a', { 'class': 'tl-seg', href: 'sessione.html#blocco-' + (i + 1), style: 'flex:' + d.min });
      a.innerHTML = '<b>' + d.min + '′</b><span>' + esc(d.title) + '</span>';
      tl.appendChild(a);
    });
  }
})();

/* Figure caricate da file, inserite nella pagina così usano gli stessi stili e caratteri */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('.svg-slot[data-src]'), function (slot) {
    fetch(slot.getAttribute('data-src'))
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) {
        if (t.indexOf('<svg') !== 0) return;
        slot.innerHTML = t;
        var sx = slot.parentNode;
        if (sx && sx.classList && sx.classList.contains('scrollx') && sx.getAttribute('data-start') === 'right') {
          sx.scrollLeft = sx.scrollWidth;
        }
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          Array.prototype.forEach.call(slot.querySelectorAll('animateMotion'), function (a) { a.parentNode.removeChild(a); });
        }
      })
      .catch(function () { slot.textContent = 'Figura non disponibile.'; });
  });
})();
