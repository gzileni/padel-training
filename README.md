# Padel 1 contro 1 · Allenamento

Sito statico per allenarsi a padel in due: impugnatura continentale, posizione di attesa, 10 colpi spiegati con figure e video, traiettorie animate e una pagina dedicata alla sessione da 90 minuti, con il dettaglio di ogni blocco e un timer da usare a bordo campo.

**Sito:** https://gzileni.github.io/padel-training/

## Lingue

Italiano e inglese, con il selettore IT/EN in alto. La scelta resta salvata nel browser; si può anche aprire il sito direttamente in inglese con `?lang=en`. Le traduzioni sono in `assets/i18n.js`; `tools/en.txt` ne è la sorgente.

## Struttura

- `index.html`: impugnatura, posizione di attesa, i 10 colpi, traiettorie animate.
- `sessione.html`: la sessione da 90 minuti, blocco per blocco, con fasi minuto per minuto e timer.
- `assets/style.css`: stile (mobile first).
- `assets/i18n.js`: traduzione inglese e selettore della lingua.
- `assets/court.js`: schemi del campo animati, condivisi dalle due pagine.
- `assets/app.js`: dati dei colpi, filtri, video YouTube caricati al tocco, controlli delle traiettorie, caricamento delle figure.
- `assets/session.js`: dati dei blocchi e delle fasi, timer a fasi.
- `assets/fig/`: figure SVG caricate dalla pagina.
- `tools/players.py` e `tools/figures.py`: generano le illustrazioni SVG dei giocatori, della mano sul manico e delle scene laterali.

Nessuna dipendenza e nessun passo di build. Le figure in `assets/fig/` si caricano da un server: GitHub Pages va bene, l'apertura diretta del file no.

## Crediti

Video tutorial di [The Padel School](https://www.youtube.com/c/ThePadelSchool), incorporati da YouTube. Figure e animazioni originali.
