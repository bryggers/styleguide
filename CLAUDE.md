# Styleguide von Bryggers – Projektgedächtnis (Kern)

Wie Styr, Pleje, Vink, Hus und Kvit heißen, aussehen, sich bedienen und reden, und wie Dokumente darüber
aussehen. Das Repo ist seit dem 28. Dezember 2026 **öffentlich**, jeder Push ist sofort zu sehen, und kein
Force-Push. Nichts aus einem echten Haushalt kommt hinein: keine Namen, Adressen, Beträge, Hosts. In den
Mustern wohnen Anna und Ben.

## Benutzen

- **An einer App arbeiten:** das passende Kapitel in [README.md](README.md) lesen, dann `docs/oberflaeche.md`
  der App. Widersprechen sich beide, gilt die App, und hier gehört es berichtigt.
- **Ein Dokument bauen** (Bericht, Anleitung, Übersicht): [vorlage.html](vorlage.html) kopieren, Inhalt
  ersetzen. [bryggers.css](bryggers.css) steckt schon darin und lädt nichts nach.
- **Eine neue App:** Kapitel „Name und Zeichen“, dann „Bevor etwas dazukommt“.

## Ändern

| Was | Wo |
|---|---|
| Regeln und Texte | `README.md`, die Seite wird daraus gebaut |
| Bausteine für Dokumente | `werkzeug/dokument.css`, **nie** `bryggers.css` |
| Muster auf der Seite | `werkzeug/muster.mjs`, Aussehen der Seite `werkzeug/seite.css` |
| Vorlage | `werkzeug/vorlage.html` |

```sh
node werkzeug/bauen.mjs     # bryggers.css, symbole/, vorlage.html, styleguide.html
node werkzeug/bilder.mjs    # bilder/ für die README, rund zehn Sekunden
node werkzeug/breiten.mjs   # läuft auf irgendeiner Breite etwas quer? auch rund zehn Sekunden
node werkzeug/pruefen.mjs   # Kontraste, und wo die Apps abweichen
```

Kein Paket, kein `npm install`. Die App-Repos müssen daneben liegen (`../styr`, `../pleje`, `../vink`, `../hus`,
`../kvit`, `../bryggers-github`), gelesen wird immer `origin/main`, vorher also dort `git fetch`. Hus ist privat,
ohne Zugang dazu laufen `bauen.mjs` und `pruefen.mjs` nicht. Playwright für `bilder.mjs` und `breiten.mjs` kommt
aus einem dieser Repos.

- **Nichts abtippen, was im Code steht.** Farben, Symbole und Stile der Muster liest der Bau aus den Apps.
- **Eine Regel kommt erst hinein, wenn es sie gibt:** weil eine App sie schon hat oder weil sie entschieden ist.
  Wünsche gehören in die App.
- Klassennamen in `bryggers.css` bleiben, wie sie heißen: Fertige Dokumente tragen sie.
- Ein neues Kapitel braucht einen kurzen Namen in `KURZ` (`werkzeug/seite.mjs`), sonst bricht der Bau ab.
- Eine neue App braucht ihren Namen als Umriss in `werkzeug/wortmarken.mjs`: Albert Sans, Stärke 700, mit
  HarfBuzz gesetzt, 3,5 % enger.
- Antworten auf Deutsch, Bezeichner und Kommentare auch.
