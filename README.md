<p align="center">
  <img src="symbole/bryggers-rund.svg" width="88" alt="Bryggers-Symbol">
</p>

<h1 align="center">Styleguide</h1>

Wie Styr, Pleje, Vink, Hus und Kvit heißen, aussehen, sich bedienen und reden. Und wie aussieht, was von ihnen erzählt: Berichte, Bilder, READMEs. Was das für Apps sind, steht auf der [Org-Seite](https://github.com/bryggers).

Ausgedacht ist hier wenig. Das meiste steht längst in den Apps, nur nie an einer Stelle. Neu sind die [Dokumente](#dokumente), die Wortmarken und die Linien im [Schaubild](#schaubilder). Zusammengetragen am 28. Dezember 2026.

| Datei | Wofür |
|---|---|
| [styleguide.html](styleguide.html) | dieser Text mit Mustern zum Anfassen. Herunterladen und im Browser öffnen, ein Netz braucht sie nicht |
| [bryggers.css](bryggers.css) | Werte und Bausteine für Dokumente, alles in einer Datei |
| [vorlage.html](vorlage.html) | jeder Baustein eines Dokuments einmal, zum Abschreiben |
| [symbole/](symbole) | Symbole und Wortmarken als SVG |

Die Programme in [werkzeug/](werkzeug) bauen das alles aus den Repos der Apps. Das von Hus ist privat, ohne Zugang dazu laufen `bauen.mjs` und `pruefen.mjs` nicht. Was sie bauen, liegt fertig hier.

## Das Wichtigste

1. **Gleich gebaut, nur die Farbe ist eine andere.** Wer eine App kennt, findet sich in allen zurecht.
2. **iPhone zuerst, und zwar wie iOS.** Wo Apple eine Antwort hat, nehmen wir die. iPad und Mac bekommen eine Seitenleiste und mehr Platz, keine andere App.
3. **Farbe heißt etwas.** Der Normalfall ist grau. Rot, Orange und Gelb gibt es nur, wenn etwas ist, und immer mit Wort oder Zeichen daneben.
4. **Auf die Übersicht kommt, was jemand tun würde.** Steht eine Zeile jeden Abend da, gehört sie eine Ebene tiefer.
5. **Rückgängig statt Rückfrage.** Gefragt wird nur, wo es kein Zurück gibt.
6. **Was die App nicht weiß, sagt sie.** „Alles ruhig“ braucht einen Beleg, sonst steht dort „Stand unbekannt“.
7. **Kurz, auf Deutsch und mit du.** Ein Satz sagt, was ist. Wenn nötig, sagt ein zweiter, was zu tun ist.
8. **Keine Zahl ohne Einheit,** und beide stehen in derselben Zeile.
9. **Alles geht auch anders:** ohne Geste, ohne Farbe, ohne Bewegung und ohne hinzusehen.
10. **Nichts aus einem echten Haushalt.** In Bildern, Tests und Texten wohnen Anna und Ben.

## Die Familie

<picture>
  <source media="(max-width: 600px)" srcset="bilder/familie-schmal.webp">
  <img src="bilder/familie.webp" width="100%" alt="Fünf Zimmer nebeneinander: Styr in der Küche, Pleje in der Waschküche, Vink im Bad, Hus im Wohnzimmer und Kvit im Büro. Jedes hat den Boden seiner App und ihr Zeichen.">
</picture>

*Bryggers* ist Dänisch und heißt Hauswirtschaftsraum. So heißt die Gruppe, eine App mit dem Namen gibt es nicht.

| | heißt | kümmert sich um | Zimmer | Bereiche |
|---|---|---|---|---|
| **Styr** | Steuerung | Einkauf, Vorrat, Essen | Küche | Heute, Essen, Liste, Vorrat, Rezepte |
| **Pleje** | Pflege | Wartung, Filter, Batterien | Waschküche | Fällig, Geräte, Batterien, Material |
| **Vink** | Wink | Alarme, Verlauf, Ruhe | Bad | Aktiv, Verlauf, Stumm, Regeln |
| **Hus** | Haus | Licht, Türen, Strom | Wohnzimmer | Jetzt, Räume, Türen, Energie |
| **Kvit** | quitt | Post, Rechnungen, Fristen | Büro | Neu, Offen, Ablage, Ausgaben |

- **Ein Name** ist ein kurzes dänisches Wort, drei bis fünf Buchstaben. Es passt zur Aufgabe und lässt sich auf Deutsch aussprechen, ohne dass jemand fragt.
- Im Text steht er groß („Vink“), in der Technik klein (`vink`): Adresse, Ordner, Container, Datenbank, Metriken.
- **Mehr als fünf Bereiche** bekommt keine App. Die Einstellungen hängen am Profilbild, sie sind kein Bereich. Die Suche in Kvit ist auch keiner: Am iPhone sitzt sie als runder Knopf neben der Leiste.
- Styr hat eine eigene Org, gehört aber dazu. Klap, die App für eine Flipdot-Tafel, wohnt woanders.

## Name und Zeichen

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="bilder/zeichen-schmal-dunkel.webp">
  <source media="(max-width: 600px)" srcset="bilder/zeichen-schmal-hell.webp">
  <source media="(prefers-color-scheme: dark)" srcset="bilder/zeichen-dunkel.webp">
  <img src="bilder/zeichen-hell.webp" width="100%" alt="Die sechs Symbole in 88, 44 und 29 Punkten, darunter die Wortmarke mit einer Viertelkachel Luft ringsum.">
</picture>

Ein Symbol ist eine helle Figur auf einer eigenen Farbe. Flach, ohne Schrift, Schatten und Glanz, nur Vink hat einen Verlauf. An ihrer längsten Seite nimmt die Figur 65 bis 80 % der Kachel ein, nur die Glocke von Vink 54 %. Bei 29 Punkten muss man sie noch erkennen, und auf Schwarz muss sie auch bestehen: Im dunklen Symbolstil tauscht iOS die Farbe aus und lässt nur sie stehen.

| Datei in `symbole/` | Wofür |
|---|---|
| `vink.svg` | eckig und randlos, für App-Symbole. Die Ecken rundet das System |
| `vink-rund.svg` | mit runden Ecken (22,5 von 100), für READMEs, Dokumente und alles, wo sonst niemand rundet |
| `wortmarke-vink.svg` | Kachel und Name nebeneinander. Im Dunkeln wird der Name von selbst hell |

- **Größe:** 88 über einer README, 44 vor einer Überschrift, 30 bis 40 in einer Liste. Kleiner als 29 nur neben Schrift. Was nebeneinander steht, ist gleich groß.
- **Luft:** ringsum eine Viertelkachel. So weit steht in der Wortmarke auch der Name weg.
- **Auf farbigem Boden** steht die Figur ohne Kachel, in Papier, daneben fett der Name.
- **Lassen:** umfärben, drehen, Schatten oder Rand dazu, zwei Symbole zu einem bauen, den Namen in einer anderen Schrift setzen, die Figur ohne Kachel auf Weiß stellen.
- **Eine neue App** bekommt eine Farbe, die es noch nicht gibt, auch nicht ähnlich. Vergeben sind außerhalb der fünf schon Kobaltblau (Bryggers), Moosgrün, Karamell, Himmelblau und Schwarz mit Gelbgrün.

## Farbe

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="bilder/farben-schmal-dunkel.webp">
  <source media="(max-width: 600px)" srcset="bilder/farben-schmal-hell.webp">
  <source media="(prefers-color-scheme: dark)" srcset="bilder/farben-dunkel.webp">
  <img src="bilder/farben-hell.webp" width="100%" alt="Farben der Apps, die Grautöne und die Farben für Zustände, jeweils mit Namen und Wert.">
</picture>

### Jede App hat eine

| | Symbol | in der App, hell | in der App, dunkel |
|---|---|---|---|
| **Styr** | Petrol `#0B6274` | `#0B6274` | `#6CCFDD` |
| **Pleje** | Pflaume `#6E3B7E` | `#6E3B7E` | `#C49AD6` |
| **Vink** | Rot `#E0392B` nach `#A3170F` | Graphit `#3A3A3C` | `#D1D1D6` |
| **Hus** | Schiefer `#45546A` | `#3D5573` | `#A9BDD6` |
| **Kvit** | Stempeltinte `#4A42B0` | `#4A42B0` | `#B3AEF5` |
| **Bryggers** | Kobaltblau `#2B4FB0` | | |

In der App ist Vink grau, denn Rot, Orange, Blau und Grün gehören dort den Alarmen. In Styr darf sich jede Person eine andere Farbe aussuchen, acht stehen bereit, Petrol ist der Anfang.

Die Farbe steht am gewählten Bereich, an Knöpfen, Haken und Verweisen. **Kräftig gefüllt ist nur, was gewählt ist oder als Nächstes kommt,** also ein Hauptknopf je Ansicht. Alles andere bleibt grau. Nur Pleje gibt jeder Geräteart ein farbiges Kästchen, so wie iOS in seinen Einstellungen. Daran erkennt man sie wieder, eine Meldung ist das nicht.

Auseinanderhalten kann die fünf nicht jeder: Wer kein Grün sieht, hält Styr, Pleje und Hus leicht für dieselbe Farbe, Bryggers und Kvit auch. Deshalb steht neben der Farbe immer das Zeichen oder der Name.

### Was Farben heißen

| | Styr | Pleje | Vink | Hus | Kvit |
|---|---|---|---|---|---|
| **Rot** | alle, abgelaufen | überfällig, leer | kritisch | Störung | überfällig |
| **Orange** | geht zur Neige | diese Woche, bald leer | Warnung | offen, sitzt fest | zu tun |
| **Grün** | genug da | noch genug, erledigt | behoben | alles zu | stimmt |
| **Blau** | | | Hinweis | | |
| **Indigo** | | später | stumm | | |
| **Gelb** | | | | Licht | Textmarker, nur auf Papier |

Rot ist überall auch „Löschen“, und ein Schalter, der an ist, hat das Grün von iOS. In Hus ist Gelb das Licht, und Orange heißt, dass jemand hin muss: Etwas steht offen, oder der Mäher sitzt fest. Eine überfällige Wartung steht dort deshalb fett statt orange.

### Werte für die App

| Variable | hell | dunkel | wofür |
|---|---|---|---|
| `--flaeche-tief` | `#F2F2F7` | `#000000` | die Seite |
| `--flaeche` | `#FFFFFF` | `#1C1C1E` | Karten und Zeilen |
| `--flaeche-hoch` | `#FFFFFF` | `#2C2C2E` | Blätter und Menüs |
| `--flaeche-gedrueckt` | `#E5E5EA` | `#3A3A3C` | die Zeile unter dem Finger |
| `--text` | `#1C1C1E` | `#F2F2F7` | Schrift |
| `--text-zweit` | `#66666A` | `#98989F` | zweite Zeile, Werte, Fußnoten |
| `--linie` | `#D1D1D6` | `#38383A` | Trennlinien |
| `--ruhend` | `#E9E9EE` | `#2C2C2E` | ein Knopf, der gerade nichts tut |
| `--schwere-kritisch` | `#C4161C` | `#FF6961` | Rot |
| `--schwere-warnung` | `#A14D00` | `#FFB340` | Orange |
| `--schwere-behoben` | `#17541F` | `#6FD97E` | Grün |
| `--schwere-info` | `#0A5CAD` | `#70B4FF` | Blau |
| `--stumm` | `#5856D6` | `#5E5CE6` | Indigo, als Fläche mit weißer Schrift |
| `--zerstoerend` | `#D13438` | `#D13438` | Löschen, als Fläche mit weißer Schrift |

- **Jede Farbe gibt es hell und dunkel,** die Farbe der App und die Grautöne beide Male auch für „Kontrast erhöhen“. Einen Umschalter in der App gibt es nicht, das entscheidet das Gerät.
- **Kontrast:** Schrift hat mindestens 4,5 : 1, auch auf Grau. Große Schrift und Zeichen kommen mit 3 : 1 aus. Ausgenommen sind Knöpfe, die gerade ruhen, und der graue Beispieltext in leeren Feldern, wie in iOS.
- **Ein ruhender Knopf ist grau,** nicht blass in der Farbe der App. Blass sieht kaputt aus.

## Schrift

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="bilder/schrift-schmal-dunkel.webp">
  <source media="(max-width: 600px)" srcset="bilder/schrift-schmal-hell.webp">
  <source media="(prefers-color-scheme: dark)" srcset="bilder/schrift-dunkel.webp">
  <img src="bilder/schrift-hell.webp" width="100%" alt="Links die Größen in der App in der Systemschrift, rechts Albert Sans für alles außerhalb.">
</picture>

**In der App** steht die Schrift des Geräts, bei Apple also SF. **Draußen** steht [Albert Sans](https://fonts.google.com/specimen/Albert+Sans), gezeichnet in Dänemark nach skandinavischer Architektenschrift.

| Variable | Punkte | Stärke | wofür |
|---|---|---|---|
| `--gross-titel` | 34 | 700 | Titel der Seite |
| `--titel-1` | 28 | 600 bis 700 | der eine große Wert, der Absender eines Belegs |
| `--titel-2` | 22 | 700 | „Alles gepflegt“ |
| `--titel-3` | 20 | 400 | Knöpfe im Aktionsblatt |
| `--kopfzeile` | 17 | 600 | über einer Karte, im Kopf eines Blatts |
| `--koerper` | 17 | 400 | Zeilen |
| `--hinweis` | 16 | 500, gewählt 600 | Umschalter |
| `--unterzeile` | 15 | 400 bis 600 | zweite Zeile, Knopf in der Zeile |
| `--fussnote` | 13 | 400 | Erklärung unter einer Karte |
| `--bildunterschrift` | 12 | 400 | das Kleinste, was es gibt |

- **17 ist nur der Anfang.** Am iPhone und iPad gilt die Textgröße aus den Einstellungen. Titel wachsen langsamer mit, Kleines wird nie kleiner als 11.
- **Überschriften** stehen nie in Großbuchstaben.
- **Zahlen untereinander** brauchen Ziffern, die alle gleich breit sind (`tabular-nums`). Albert Sans hat keine: Die 1 ist halb so breit wie die 4. In Dokumenten setzt solche Spalten deshalb die Systemschrift.
- **Albert Sans** steht im Text in Stärke 400, Wörtliches in 500, Kapseln und Tabellenköpfe in 600, Überschriften in 700. Je größer sie sind, desto enger, die größte um 3,5 %.

## Ton

Nüchtern, trocken, kurz. Hauptsätze, die sagen, was ist. Zahlen statt Adjektive, ein Fall aus dem Alltag statt einer Eigenschaft. Kein Lob in eigener Sache, keine Ausrufezeichen, keine Emojis, nichts, was erst noch kommt. Witz darf im Nebensatz stehen. Muss man ihn erklären, fliegt er raus.

| So | Nicht so |
|---|---|
| Filter tauschen, seit fünf Tagen überfällig. | Achtung! Bitte denken Sie daran, Ihren Filter zeitnah zu wechseln. |
| Selbst überweist Kvit nichts, und Zugang zu einem Konto hat es auch nicht. | Bei Kvit steht Ihre Sicherheit an erster Stelle. |
| Fertige Produkte sind das nicht. Wir benutzen sie. | Eine leistungsstarke Suite für das smarte Zuhause von morgen. |
| Der März fehlt noch, dafür reichten die Aufzeichnungen nicht. | Kleinere Restarbeiten folgen in Kürze. |

- **Eine Überschrift, die etwas erzählt, ist eine Lage:** „Unten brennt noch Licht“, nicht „Lichtsteuerung“. Nur zum Nachschlagen heißt sie wie die Sache, so wie hier.
- **Was nicht fertig oder nicht geprüft ist,** steht genauso deutlich da wie der Rest.
- **Nicht jede Zeile braucht einen Doppelpunkt,** und kein Satz braucht drei Aufzählungen.

## Maß und Form

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="bilder/form-schmal-dunkel.webp">
  <source media="(max-width: 600px)" srcset="bilder/form-schmal-hell.webp">
  <source media="(prefers-color-scheme: dark)" srcset="bilder/form-dunkel.webp">
  <img src="bilder/form-hell.webp" width="100%" alt="Eine Karte mit Maßen: Rundung 26, Zeile 52, Rand 16, Knopf 34 mit einer Trefffläche von 44, darin eine Kachel mit Rundung 18.">
</picture>

**Abstände** kommen aus dem Viererraster: 4, 8, 12, 16, 24, 32, 48 (`--raum-1` bis `--raum-7`). Der Seitenrand ist 16.

| Was | Punkte |
|---|---|
| Zeile | mindestens 52 hoch, mit zwei Zeilen Text 60 |
| Knopf über die ganze Breite | 52, Kapsel |
| Knopf in einer Zeile | 34 zu sehen, 44 zu treffen |
| kleinste Trefffläche | 44 × 44 |
| Umschalter | 36, Kapsel |
| Suchfeld | 44, Kapsel |
| Schalter | 64 × 28, Griff 39 × 24 |
| Leiste unten | 58, Kapsel |
| Rundung einer Karte | 26 |
| Rundung von etwas, das 8 in einer Karte liegt | 18, also 26 − 8 |
| Rundung eines Blatts | 38 |
| Rundung von Vorschaubildern und Kästchen | 8 |

- **Eine Rundung je Ansicht.** Was innen liegt, ist konzentrisch (außen minus Abstand) oder eckig.
- **Pläne und ganze Seiten Papier bleiben eckig.** Ein Grundriss mit runden Ecken stimmt nicht.
- **Breiten kommen aus dem Raster,** nie aus der Länge der Beschriftung. Kanten liegen übereinander, nichts wirkt gewürfelt.
- **Karten haben keinen Schatten.** Schatten hat nur, was schwebt: Leiste, Hinweis, Blatt, Menü.

| Fenster | Aufbau |
|---|---|
| schmaler als 768 oder niedriger als 500 | Leiste unten, schwebend, nur Zeichen |
| ab 768 × 500 | Seitenleiste, 84 breit, Zeichen und kleiner Name |
| ab 1100 | Seitenleiste, 240 breit, mit Namen, einklappbar. Daneben ist Platz für Liste und Inhalt zugleich |

**Blätter** kommen im schmalen Fenster von unten, ab 768 Breite stehen die meisten in der Mitte. Die Einstellungen fahren von oben herein, wo das Profilbild sitzt. Neben der Seitenleiste und in Hus sind sie eine Seite.

Der Inhalt wird höchstens 720 breit, samt Rand, in Styr 44 rem. Mehr bekommt nur, was nebeneinandersteht: in Hus bis 1180, beim Beleg in Kvit bis 1080. Es zählt der Platz, nicht das Gerät: Ein schmales Fenster am Mac sieht aus wie ein iPhone.

## Bausteine

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="bilder/bausteine-schmal-dunkel.webp">
  <source media="(max-width: 600px)" srcset="bilder/bausteine-schmal-hell.webp">
  <source media="(prefers-color-scheme: dark)" srcset="bilder/bausteine-dunkel.webp">
  <img src="bilder/bausteine-hell.webp" width="100%" alt="Liste, Schalter, Umschalter, Suchfeld, Knöpfe, Band, Hinweis, Aktionsblatt, leere Ansicht und Leiste, so wie sie in den Apps aussehen.">
</picture>

| Baustein | wo er steht | Regel |
|---|---|---|
| **Kopf** | `Seite.svelte`, in Styr `Seitenkopf.svelte` | In den Bereichen steht der große Titel auf der Höhe des Profilbilds, auf Unterseiten unter „‹ …“. Knöpfe kommen in den Bereichen deshalb nach rechts, neben das Bild. Ist der Titel zu breit dafür, rückt er darunter, in Styr bricht er um |
| **Liste** | `.liste`, `.zeile` | Links, worum es geht, rechts, was gilt. Unter dem Finger wird die ganze Zeile grau, und ihre Linien verschwinden |
| **Überschrift** | `.gruppe > h2`, `.kopf` | Grau über Einstellungen, in Textfarbe über Inhalten. Eine Zahl daneben ist grau und nicht fett |
| **Hauptknopf** | `--akzent-voll` | Einer je Ansicht, gefüllt. Der zweite Weg daneben ist getönt |
| **Knopf in der Zeile** | `.kapselknopf`, `.pille` | Ein Wort, das sagt, was passiert: „Bestellt“, „Schließen“ |
| **Schalter** | `Schalter.svelte` | Gilt in den Einstellungen sofort. Klappt es nicht, springt er zurück. Unter den Eingaben eines Blatts gilt er mit „Sichern“ |
| **Umschalter** | `.segmente` | Zwei bis fünf gleichrangige Ansichten, alle Felder gleich breit |
| **Suchfeld** | `.suchfeld` | Steht über der Liste, die es durchsucht. ⌘F springt hinein |
| **Filter** | `Merkmale.svelte` | Kapseln über der Liste, je Merkmal eine. Was gewählt ist, steht vorn, ist gefüllt und trägt ein Kreuz. Bisher nur in Kvit |
| **Auswahl** | `Auswahlleiste.svelte` | Nach „Auswählen“ steht am iPhone dort, wo sonst die Bereiche sind, was mit mehreren Zeilen zugleich geht. Bisher nur in Kvit |
| **Säulen** | `Saeulen.svelte` | Beträge je Monat oder Jahr, alle in einer Farbe. Eine Zahl trägt nur die gewählte, sonst die höchste. Antippen lässt sich die ganze Spalte. Bisher nur in Kvit |
| **Band** | `.band` | Oben auf der Seite, solange etwas nicht stimmt, etwa ohne Verbindung |
| **Hinweis** | `Hinweis.svelte` | Unten, immer dunkel. Bleibt gewöhnlich 3 Sekunden, mit „Rückgängig“ 6, nach dem Papierkorb in Kvit 9, mit „Ansehen“ 10 |
| **Blatt** | `Formblatt.svelte` | „Abbrechen“ links, „Sichern“ rechts und grau, bis sich etwas geändert hat. Mit `tippen` ist die Tastatur gleich offen |
| **Aktionsblatt** | `Aktionsblatt.svelte` | Die Frage, wo es kein Rückgängig gibt, oder die Wahl zwischen mehreren Wegen. Rot, was zerstört, „Abbrechen“ fett und für sich |
| **Wischen** | `Wischzeile.svelte` | Nach links: löschen, erledigen, stummschalten. Nach rechts: was dazukommt. Ab der Hälfte gilt es beim Loslassen, bei zwei Knöpfen auf einer Seite ab 65 % |
| **Leere Ansicht** | `Leer.svelte` | Zeichen, Titel, ein Satz. Mit Haken ist es eine gute Nachricht |
| **Zeichen** | `Symbol.svelte` | Framework7 Icons und Eigenes in derselben Strichstärke, eingetragen in `werkzeuge/symbole.ts`. Am gewählten Bereich gefüllt, sonst als Strich. In die Seite selbst gezeichnet wird nur, was kein Zeichen ist: der große Haken, ein Ring, der GiroCode |
| **Profilbild** | `Plakette.svelte` | Das Foto, sonst der erste Buchstabe auf der Farbe der App. In Styr hat jede Person ihre eigene |

**Glas** gibt es nur am iPhone und nur für das, was schwebt. Nie für einen Knopf, nie im Inhalt. Ab 768 × 500 ist alles deckend, bei „Kontrast erhöhen“ auch.

**Neue Bausteine** entstehen in einer App und wandern von dort in die anderen, verglichen wird mit Pleje. Dateien wie `zug.ts`, `lauf.ts` und `feder.ts` sind schon in jeder App gleich, die sie hat, bis auf den Namen der App. Wer so eine ändert, ändert sie überall. Welche es sind, sagt `node werkzeug/pruefen.mjs`.

## Bewegung

| Was sich bewegt | wie lange | womit |
|---|---|---|
| Seite schiebt sich herein | 0,38 s | `cubic-bezier(0.22, 0.15, 0.16, 1)`, die alte weicht um 30 % |
| Hineinfahren in Zimmer, Kamera, Beleg | 0,45 s | dieselbe Kurve |
| Blatt | Antwort 0,35 s herein, 0,5 s hinaus | Feder, schwingt nicht über |
| Linse am gewählten Bereich | 0,42 s | `cubic-bezier(0.3, 1.45, 0.5, 1)`, federt leicht nach |
| Schalter, Umschalter | 0,4 s, 0,36 s | `cubic-bezier(0.3, 1.3, 0.5, 1)`, `cubic-bezier(0.3, 1.2, 0.5, 1)` |
| Leiste wird beim Rollen kleiner | 0,28 s auf 84 % | `cubic-bezier(0.3, 0.9, 0.4, 1)` |

- **Bewegt wird nur, was sich ändert.** Zwischen den Bereichen springt die Ansicht, wie in iOS.
- **Der Finger führt.** Was er zieht, folgt ihm sofort und lässt sich unterwegs wieder greifen.
- **Bei „Bewegung reduzieren“** fährt nichts. Blätter blenden ein und aus, der Kringel dreht sich langsamer.
- **Der spürbare Tick** kommt, wo etwas umspringt oder abgehakt wird. Nie beim Blättern, Rollen oder Schreiben.
- **Eine Geste ist eine Zugabe.** Dasselbe geht immer auch als Knopf, mit der Tastatur oder als Regler für VoiceOver.

## Wörter

| Lage | Wortlaut |
|---|---|
| ein Blatt ohne Folgen schließen | Abbrechen |
| behalten, was man eingetragen hat | Sichern, nie „Speichern“ |
| ein Blatt schließen, in dem alles schon gilt | Fertig |
| danach ist es weg | Löschen |
| es geht nur aus einer Liste und lässt sich zurückholen | Entfernen |
| zweiter Tipp auf denselben Knopf | Wirklich löschen? |
| Eingetragenes wegwerfen | Änderungen verwerfen, daneben „Weiter bearbeiten“ |
| noch einmal probieren | Erneut versuchen |
| es lädt, es arbeitet | Wird geladen …, Einen Moment … |
| kein Netz | Keine Verbindung zu Vink. |
| es kam keine Antwort | Vink antwortet nicht. Ob es ankam, ist noch unklar. |
| jemand war schneller | Diesen Alarm gibt es nicht mehr. |
| eine Mitteilung ist verpufft | Zuletzt gemeldet: …, daneben „Ansehen“ |

- **Zeit steht so da, wie man sie sagt:** „seit 6 Tagen“, „bis Mi“, „noch 19 Läufe“, „um 14:55 Uhr“.
- **Zahl und Einheit** trennt ein geschütztes Leerzeichen. Der Punkt zwischen zwei Angaben steht am Ende der Zeile, nie am Anfang der nächsten. In Schnittstellen und in der Datenbank steht ein gewöhnliches, dort vergleicht vielleicht jemand.
- **In einer Reihe** steht die Einheit an allen Zahlen oder an keiner.
- **Personen** heißen beim Namen, Geräte auch: „Fensterkontakt Bad“, nicht „Regel 14“.
- **Anführungszeichen** sind „diese“, Auslassungspunkte haben ein Leerzeichen davor.

## Zustände

| Lage | Was dasteht |
|---|---|
| nichts zu tun | eine gute Nachricht mit Haken: „Alles gepflegt“, „Nichts offen“ |
| noch nichts angelegt | womit man anfängt, mit Knopf |
| nichts gefunden | „Keine Treffer“ und wonach gesucht wurde, in einer Zeile kurz „Nichts gefunden“ |
| es dauert | das Alte bleibt stehen. Beim Seitenwechsel dreht sich nach 0,8 Sekunden ein Kringel, in einer Zeile schon nach 0,3 |
| kein Netz | die Seite, wie sie war. Was sich nicht mehr belegen lässt, gilt als ungeprüft. Nichts springt, nichts Getipptes geht verloren. Wer die App erst dann öffnet, liest „Keine Verbindung“, nur Styr hat sich die Einkaufsliste gemerkt |
| die Antwort bleibt aus | dass es unklar ist. Der Knopf ruht, bis die Liste wieder stimmt, sonst entsteht dasselbe zweimal |
| eine Quelle schweigt | „Stand unbekannt“ oder „wird geprüft …“, nie der alte Stand als wahr |
| etwas ist abgehakt, stumm oder gelöscht | sofort, darunter „Rückgängig“ |
| es gibt kein Zurück | derselbe Knopf fragt „Wirklich löschen?“. Der zweite Tipp gilt erst nach 0,6 Sekunden, vorher hat das niemand gelesen |

**Was nachkommt, hat seinen Platz schon.** Rutscht eine Zeile unter dem Finger weg, trifft der Tipp die falsche Rechnung.

## Mitteilungen

| Titel | Text |
|---|---|
| Schornsteinfeger Voß: 68,40 € | Kehrung. Bitte bis 18. Dezember überweisen. |
| Spülmaschine ist fertig | Seit 15:01 Uhr. |
| Heute: Linsen-Dal | Es fehlt noch: Kokosmilch |

- **Der Titel sagt, worum es geht,** der Text, was ist oder was zu tun ist.
- **Jede App schickt ihre eigenen.** Ein Tipp öffnet genau die Sache, dort erledigt man sie mit einem weiteren.
- **Zu einer Sache gibt es eine Mitteilung.** Die neue ersetzt die alte: Aus „Bitte überweisen“ wird „Anna hat überwiesen“. Kommt viel auf einmal, ist es eine für alles, und die öffnet die Übersicht.
- **Eingeschaltet wird je Gerät,** und iOS fragt erst nach einem Tipp.
- **In der Nachtruhe** kommt nichts, nur Kritisches in Vink. Morgens steht in einer Mitteilung, wie viel es war. Hus wartet bis dahin und lässt weg, was sich erledigt hat.

## Für alle

- **Große Schrift:** Bis zur größten Stufe (AX5) bricht der Inhalt um, statt abzuschneiden, und der Wert rückt unter den Text. Nur Namen in Leisten und engen Kacheln und lange Adressen dürfen mit … enden.
- **VoiceOver:** Eine Zeile ist ein Satz. Je Handgriff gibt es eine Ansage, und angesagt wird nur, was belegt ist. Verschwindet eine Zeile, geht der Fokus zur nächsten, sonst zur vorigen, zuletzt zur Überschrift. In Hus und Vink nie auf einen Knopf, sonst setzt der nächste Doppeltipp ein Tor in Bewegung.
- **Tastatur:** ⌘ mit einer Zahl wechselt den Bereich, ⌘F springt in die Suche, Esc schließt. Außer in Styr reicht die Zahl allein. Der Fokus hat einen Ring von 3 Punkten, aber nur nach der Tastatur, nicht nach einem Tipp.
- **Ein Knopf, der wartet,** bekommt `aria-disabled` und nicht `disabled`. Sonst verliert er den Fokus, und VoiceOver beginnt von vorn.

## An der Wand

Hus gibt es auch für einen Bildschirm, den niemand anfasst. Dort gilt anderes:

- **Zuerst den Abstand ausrechnen,** dann die Schrift, dann erst gestalten.
- Immer dunkel, nichts bewegt sich, alles bleibt an seiner Stelle. Nur die Mülltonnen rücken nach.
- Schrift und Linien auf Schwarz, keine Kacheln, keine Emojis. Die Ausnahme ist der rote Balken, wenn es klingelt.
- Die Schrift bringt Hus mit (Inter). Ein kleiner Rechner hat selten eine, die man von weitem gern liest.
- Wer da ist, Kameras, Schlösser und Termine stehen nicht dort: Es liest jeder mit, der davorsteht.

## Dokumente

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="bilder/dokument-schmal-dunkel.webp">
  <source media="(max-width: 600px)" srcset="bilder/dokument-schmal-hell.webp">
  <source media="(prefers-color-scheme: dark)" srcset="bilder/dokument-dunkel.webp">
  <img src="bilder/dokument-hell.webp" width="100%" alt="Kopf eines Berichts als blaues Zimmer mit Fenster, darunter die fünf Zustände als Kapseln, eine nummerierte Liste und Zahlen mit Erklärung.">
</picture>

Ein Bericht, eine Anleitung oder eine Übersicht ist keine App. Man liest von oben nach unten und tippt kaum. Dafür gibt es [bryggers.css](bryggers.css): unverändert in ein `<style>` legen, den Text in `<main class="dokument">`, fertig. Am schnellsten geht es, [vorlage.html](vorlage.html) zu kopieren und den Inhalt zu ersetzen.

| | App | Dokument |
|---|---|---|
| **Grund** | Grau, im Dunkeln Schwarz | Papier `#F6EEDF`, im Dunkeln Nacht `#1B2430` |
| **Schrift** | die des Geräts | Albert Sans, Zahlenspalten in der des Geräts |
| **Farbe** | die der App | Blau von Bryggers. Ein Abschnitt über eine App nimmt ihre an |
| **Text** | steht in Karten | steht auf dem Papier, rund 68 Zeichen breit |
| **Karte** | der Normalfall | nur für etwas, das für sich steht |
| **Verweis** | farbig | farbig und unterstrichen |
| **Leisten, Glas, Bewegung** | ja | nein |
| **Gleich bleiben** | Farben für Zustände, Rundungen, Abstände, Symbole, Wörter, hell und dunkel, 4,5 : 1 | |

| Baustein | so |
|---|---|
| Kopf | `<header class="kopf">`, einer je Dokument, mit Absender, Überschrift und zwei Sätzen |
| Überschrift mit App | `<div class="titelzeile">` mit `<span class="kachel" data-app="hus">`, bis zu vier Kacheln, sonst die von Bryggers |
| Zustand | `<span class="stand laeuft">`: läuft, `wartet`: wartet auf dich, `fertig`, `offen`: nicht fertig, `kaputt`: geht nicht |
| Frage | `<div class="hinweis wartet">`, erst die Frage, dann, was nach dem Ja passiert |
| Liste | `<ul class="liste">`, als `<ol>` mit Nummern, damit „ja zu 1 und 3“ eine Antwort ist |
| Zahlen | `<dl class="zahlen">`, untereinander, dahinter, was sie heißen. Ein Wert mit mehr als neun Zeichen bekommt `class="lang"`, dann rückt die Erklärung am iPhone darunter |
| Tabelle | `<div class="tabelle">` darum, Zahlen mit `class="zahl"`, am iPhone als Blöcke mit `class="stapelt"` |
| Bild | `<figure class="bild iphone">`, `ipad`, `mac` oder `quadrat`, nebeneinander in `<div class="bilder">`. Jedes `<img>` mit `decoding="sync"`, sonst zeigt Safari beim Rollen kurz leere Rahmen |
| Tafel | `<figure class="bild mac tafel">` mit `<div class="rolle">` um das Bild: mehrere Aufnahmen in einem. Am iPhone bleibt es 820 breit und lässt sich zur Seite schieben |
| Diagramm | `<figure class="diagramm">` mit zwei SVG, `breit` und `schmal`. Beschriftet wird an der Linie |
| Einzelheiten | `<details>`: Prüfung, Rückweg, alles, was man nur manchmal braucht |
| Thema | `<details class="thema">`: in der Zeile Kachel, Titel, ein Satz und der Zustand. In einem langen Bericht steht so alles, was keine Antwort braucht. Was eine braucht, steht offen darüber |

- **Zimmer sind eckig, Karten rund.** Der Kopf ist ein Zimmer: Boden in der Farbe der App, außen herum die Wand, oben ein Fenster.
- **Das Wichtigste steht im Kopf.** Wer nur den liest, weiß Bescheid.
- **Gedruckt** wird immer hell, ohne Zimmer und ohne Papierton, auch wenn der Bildschirm dunkel ist. Zustände und Hinweise behalten ihre Farbe.

## Bilder

Auf der Org-Seite und bei Instagram steht jede App in ihrem Zimmer: Wand aus Papier, Boden in der Farbe der App, oben ihr Zeichen und „**Vink** heißt Wink“, darunter eine Karte mit einer Aufnahme. Dasselbe Gerüst für alle, sonst wirkt es zusammengewürfelt. In den READMEs stehen die Aufnahmen für sich.

| | Wert |
|---|---|
| Papier, für Wände und Schrift auf Farbe | `#F6EEDF` |
| Karte | `#FBF7EE` |
| Tinte, für Schrift auf Papier | `#27354B` |
| Linie auf Papier | `#D5CCBD` |
| Nacht, Nachtblau | `#1B2430`, `#17264F` |
| Garten | `#3C6149` |

- **Aufnahmen sind echt, die Daten erfunden.** Keine echten Namen, Beträge, Adressen, Kennzeichen, auch nicht verpixelt.
- **Das erfundene Haus muss bewohnbar sein.** Vor der Haustür steht keine Garderobe, vor dem Fenster hängt keine Lampe, und keine Tür schlägt gegen die Treppe.
- **Aufnahmen** gibt es hell und dunkel, als Paar in einem `<picture>` und vom selben erfundenen Tag. Ein Zimmer hat nur eine Fassung.
- **Für iPhone und Mac** gibt es zwei Zuschnitte, wenn Schrift im Bild ist. Am iPhone ist es nur rund 300 Punkte breit.
- **Gezeigt wird nur, was läuft.**

## Schaubilder

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="bilder/linien-schmal-dunkel.webp">
  <source media="(max-width: 600px)" srcset="bilder/linien-schmal-hell.webp">
  <source media="(prefers-color-scheme: dark)" srcset="bilder/linien-dunkel.webp">
  <img src="bilder/linien-hell.webp" width="100%" alt="Sechs Linien mit offener Spitze: Styr petrol, Pleje pflaume, Vink rot, Hus gelb, Kvit blauviolett und grau für andere Programme. An jeder steht, was sie bringt.">
</picture>

Die Farbe sagt, **von wem etwas kommt.** Grau kommt von den anderen Programmen: Home Assistant, Paperless, Monitoring. So steht es seit dem 28. Dezember 2026 auf der [Org-Seite](https://github.com/bryggers).

| | hell | dunkel |
|---|---|---|
| **Styr** | `#0B6274` | `#6CCFDD` |
| **Pleje** | `#6E3B7E` | `#C49AD6` |
| **Vink** | `#A3170F` | `#FF6961` |
| **Hus** | `#946900` | `#E9C46A` |
| **Kvit** | `#4A42B0` | `#B3AEF5` |
| **andere Programme** | `#7D8590`, Wort `#59636E` | `#7D8590`, Wort `#9198A1` |

- **Hus ist hier gelb** wie das Licht in seinem Fenster. Schiefer gliche Styr und dem Grau der anderen.
- **Eine Linie hat eine Richtung und eine Spitze.** Geht etwas hin und her, sind es zwei Linien.
- **Das Wort steht daneben,** in derselben Farbe, 12 Punkte, Stärke 500, höchstens zwei Zeilen. Der Name unter einem Symbol hat die Farbe seiner Linien, dann braucht es keine Legende.
- **Maße:** Linie 1,75, Ecken und Enden rund, Bogen 12, Spitze offen und 4,6 lang. Zwei Linien nebeneinander liegen 12 auseinander, die obere geht nach rechts, die untere nach links.
- **Wer miteinander spricht, steht nebeneinander.** Jede Linie endet an der App, um die es geht, nicht an einem Rahmen.
- **Vor dem Zeichnen** jede Verbindung im Code nachsehen. Pfeile werden wörtlich gelesen.

## READMEs und Code

So ist eine README aufgebaut, die von Styr noch nicht:

1. Symbol (88 breit) und Name in der Mitte.
2. „*Vink* ist Dänisch und heißt Wink oder Hinweis.“ Danach in wenigen Sätzen, was die App tut und was nicht, und dass sie kein fertiges Produkt ist.
3. Eine Reihe mit vier oder fünf Aufnahmen, je 150 breit, hell und dunkel, darunter, was man sieht.
4. Eine Geschichte in vier nummerierten Schritten: „Eine Platte läuft voll“, „Der Schornsteinfeger war da“. Kvit hat drei.
5. „Und sonst“, „Was man braucht“, „Installieren“.

- **Sprache:** Oberfläche, Doku, Bezeichner und Kommentare sind deutsch. Die Integrationen für Home Assistant sind englisch, dort liest die ganze Welt mit.
- **Kommentare** sagen, was gilt und warum. Wie es früher war, steht im Änderungsverlauf.
- **Dateien:** `CLAUDE.md` als kurzer Einstieg, `docs/architektur.md`, `docs/oberflaeche.md` und `docs/aenderungsverlauf.md` mit dem Neuesten oben.
- **Beispiele** heißen Anna und Ben und wohnen bei `example.net` oder `example.org`.
- **Ein Verweis in eine andere App** bekommt `onclick={nach_safari}`. Vom Home-Bildschirm aus öffnet iOS ihn sonst in einem Fenster ohne Anmeldung.
- **Lizenz:** AGPL-3.0-or-later.

## Wo die Apps noch abweichen

Stand 28. Dezember 2026, nachgezählt mit `node werkzeug/pruefen.mjs` und einmal gegen den Code gelesen. In den gemeinsamen Maßen und Grautönen stimmen Vink und Kvit bis auf die Kästchen mit Pleje überein, in Styr und Hus fehlen dazu ein paar, die sie nicht brauchen. Eigene Farben zählen nicht mit.

| Wo | Was |
|---|---|
| **Styr** | Blätter, Züge und VoiceOver laufen noch ohne die gemeinsamen Dateien (`Formblatt`, `zug`, `lauf`, `ansage`), Seiten und Blätter also mit eigenen Kurven |
| **Styr** | Die Seitenleiste kommt ab 768 Breite, auch wenn das Fenster so niedrig ist wie ein iPhone im Querformat. In engen Zeilen ist eine Trefffläche nur 28 × 28. Mit der größten Schrift liegen im Vorrat Name und Menge übereinander |
| **Pleje** | Weiß auf dem grünen Wischknopf („Erledigt“) hat 3,4 : 1, im Dunkeln nur 2,0 |
| **Pleje, Vink, Hus, Kvit** | Der graue Text im Suchfeld hat hell nur 4,4 : 1. Das Zeichen in der Leiste schrumpft beim Drücken auch bei „Bewegung reduzieren“ |
| **Alle** | Im Suchfeld sieht man den Fokus der Tastatur nicht, und beim Anmelden wird der wartende Knopf blass statt grau |
| **Alle** | Der Hauptknopf ist im Dunkeln mal kräftig mit weißer Schrift, mal hell mit dunkler. Hell ist er beim Anmelden und im Kopf eines Blatts |
| **Vink** | Der Knopf „Aufheben“ fragt nach, obwohl es danach „Rückgängig“ gibt. Beim Wischen und im Menü nach langem Drücken geht es ohne Frage |
| **Vink, Hus** | Die Kästchen links in einer Zeile sind 30 groß, in Pleje 29 |
| **Pleje, Hus** | Der Knopf in der Zeile heißt einmal `.kapselknopf` und ist getönt, einmal `.pille` und ist grau |
| **Pleje** | Die leise Fläche des Akzents ist im Dunkeln grau statt pflaumig getönt |
| **Styr, Kvit** | Rot, Orange und Grün heißen dort `--signal-…` und `--rot`, `--orange`, `--gut` statt `--schwere-…`, die Töne sind eine Spur anders. Pleje, Vink und Hus benutzen daneben auch noch einzelne `--signal-…` |
| **Kvit** | Ben heißt dort Bo |

Das ist eine Liste, kein Auftrag. Die Maße gelten seit dem 25. Dezember für Pleje, Vink, Kvit und Hus und seit dem 28. auch für Styr.

Mit Absicht anders ist Styr am Herd: Die Zutaten eines Rezepts sind 44 hoch und haben keine Linien, denn man liest sie und tippt sie nicht an. Im Kochmodus und beim Aufnehmen eines Rezepts sind die Knöpfe 56 bis 72 hoch, wegen der nassen Finger.

## Bevor etwas dazukommt

- [ ] Ein Bild gezeigt und ein Ja bekommen, auch bei einem Symbol oder einem Wort
- [ ] iPhone hochkant und quer, iPad, Mac, jeweils hell und dunkel
- [ ] mit der größten Schrift, mit „Kontrast erhöhen“ und mit „Bewegung reduzieren“
- [ ] ohne Netz, mit langsamer Antwort, ganz leer und mit drei Jahren Daten
- [ ] nur mit der Tastatur, nur mit VoiceOver
- [ ] in jeder App, die dieselbe Datei hat
- [ ] README-Bilder nachgezogen, wenn man es darauf sieht
