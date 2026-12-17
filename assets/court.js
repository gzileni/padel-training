(function () {
  'use strict';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  /* ---------- Court SVG ---------- */

  var uid = 0;
  window.PadelCourt = function (d, label) {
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
  };

  window.PADEL_BLOCKS = [
    { title: 'Riscaldamento', min: 10 },
    { title: 'Fondo incrociato', min: 15 },
    { title: 'Uscite di parete', min: 15 },
    { title: 'Rete contro fondo', min: 20 },
    { title: 'Servizio e risposta', min: 10 },
    { title: 'Gioco a punti', min: 15 },
    { title: 'Defaticamento', min: 5 }
  ];
})();
