// Macht aus README.md die Seite styleguide.html. Der Text steht nur dort, hier kommt das Aussehen dazu: der Kopf, der Grundriss zum
// Springen, Farbfelder vor den Farbwerten, und statt jedes Bilds sein lebendes Muster.
import { readFileSync } from 'node:fs';
import { APPS, HIER, NAME, WURZEL } from './quellen.mjs';

const sicher = (t) => t.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const anker = (t) => t.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replace(/ /g, '-');

/** Auszeichnung im Satz: `code`, **fett**, *Wort*, [Text](Ziel). Farbwerte bekommen ein Feld zum Kopieren. */
function satz(t) {
	const code = [];
	return sicher(t.replace(/`([^`]+)`/g, (_, c) => `\u0001${code.push(c) - 1}\u0001`))
		.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>')
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
		.replace(/\u0001(\d+)\u0001/g, (_, i) => (/^#[0-9A-F]{6}$/.test(code[i]) ? `<button type="button" class="farbe" style="--f:${code[i]}" data-wert="${code[i]}">${code[i]}</button>` : `<code${code[i].length <= 24 && !/\s/.test(code[i]) ? ' class="kurz"' : ''}>${sicher(code[i])}</code>`));
}

/** So viel Markdown, wie die README benutzt: Überschriften, Absätze, Listen, Tabellen, Bilder. */
function abschnitte(md) {
	const z = md.split('\n'), aus = [{ titel: null, teile: [] }];
	const dazu = (h) => aus.at(-1).teile.push(h);
	for (let i = 0; i < z.length; i++) {
		const l = z[i];
		if (!l.trim()) continue;
		if (l.startsWith('## ')) { aus.push({ titel: l.slice(3), teile: [] }); continue; }
		if (l.startsWith('### ')) { dazu(`<h3 id="${anker(l.slice(4))}">${satz(l.slice(4))}</h3>`); continue; }
		if (/^<(p|h1)\b/.test(l)) { while (!/<\/(p|h1)>/.test(z[i])) i++; continue; }
		if (l.startsWith('<picture>')) { let b = ''; while (!z[i].includes('</picture>')) b += z[i++]; dazu({ muster: b.match(/bilder\/([a-z]+?)(-hell)?\.webp" width/)[1], alt: b.match(/alt="([^"]*)"/)[1] }); continue; }
		if (l.startsWith('|')) {
			const reihen = []; while (z[i]?.startsWith('|')) reihen.push(z[i++].slice(1, -1).split('|').map((x) => x.trim())); i--;
			const [kopf, , ...rest] = reihen, stapelt = kopf.length > 2;
			dazu(`<div class="tabelle"><table${stapelt ? ' class="stapelt"' : ''}>${kopf.some(Boolean) ? `<thead><tr>${kopf.map((x) => `<th>${satz(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rest.map((r) => `<tr>${r.map((x, n) => (n ? `<td${stapelt && kopf[n] ? ` data-kopf="${kopf[n]}"` : ''}>${satz(x)}</td>` : `<th>${satz(x)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`); continue;
		}
		const liste = l.match(/^(- \[ \] |- |\d+\. )/);
		if (liste) {
			const punkte = []; while (/^(- |\d+\. )/.test(z[i] ?? '')) punkte.push(z[i++].replace(/^(- \[ \] |- |\d+\. )/, '')); i--;
			const art = liste[0].startsWith('- [') ? 'abhaken' : /^\d/.test(liste[0]) ? 'ol' : 'ul';
			dazu(art === 'abhaken' ? `<ul class="liste abhaken">${punkte.map((p) => `<li><label><input type="checkbox"><span>${satz(p)}</span></label></li>`).join('')}</ul>` : `<${art}>${punkte.map((p) => `<li>${satz(p)}</li>`).join('')}</${art}>`); continue;
		}
		dazu(`<p>${satz(l)}</p>`);
	}
	return aus;
}

/** Kurze Namen für den Grundriss. Fehlt einer, bricht der Bau ab, damit kein Zimmer namenlos bleibt. */
const KURZ = { 'Das Wichtigste': 'Das Wichtigste', 'Die Familie': 'Familie', 'Name und Zeichen': 'Zeichen', Farbe: 'Farbe', Schrift: 'Schrift', Ton: 'Ton', 'Maß und Form': 'Form', Bausteine: 'Bausteine', Bewegung: 'Bewegung', 'Wörter': 'Wörter', 'Zustände': 'Zustände', Mitteilungen: 'Mitteilungen', 'Für alle': 'Für alle', 'An der Wand': 'An der Wand', Dokumente: 'Dokumente', Bilder: 'Bilder', Schaubilder: 'Schaubilder', 'READMEs und Code': 'READMEs', 'Wo die Apps noch abweichen': 'Abweichungen', 'Bevor etwas dazukommt': 'Checkliste' };

const DOKUMENT = `<div class="muster papier" data-muster="dokument"><header class="kopf"><p class="absender"><span class="zeichen" data-app="bryggers"></span><b>Bryggers</b> Bericht vom 4. Mai</p><p class="h1">Der Filter ist gewechselt, das Tor klemmt.</p><p class="vorspann">Zwei Sätze, die reichen, wenn jemand nicht weiterliest.</p></header>
<p class="zustaende"><span class="stand laeuft">läuft</span> <span class="stand wartet">wartet auf dich</span> <span class="stand fertig">fertig</span> <span class="stand offen">nicht fertig</span> <span class="stand kaputt">geht nicht</span></p>
<div class="nebeneinander"><ol class="liste"><li><span>Soll der Monteur kommen?<span class="klein">Anfahrt 90&nbsp;€</span></span></li><li><span>Im Oktober schon an den Filter erinnern?<span class="klein">Er braucht eine Woche</span></span></li></ol>
<dl class="zahlen"><div><dt>38&nbsp;€</dt><dd>für zwei Filter</dd></div><div><dt>184</dt><dd>Tage bis zum nächsten Mal</dd></div></dl></div></div>`;

const wahl = (was, felder) => `<div class="wahl" role="group" aria-label="${was}">${felder.map(([w, t], i) => `<button type="button" data-${was === 'App' ? 'setze-app' : 'setze-licht'}="${w}" aria-pressed="${was === 'App' ? w === 'pleje' : i === 0}">${t}</button>`).join('')}</div>`;

export function seite(css, muster) {
	const [vorn, ...kapitel] = abschnitte(readFileSync(`${WURZEL}/README.md`, 'utf8'));
	const zeig = (t) => {
		if (typeof t === 'string') return t;
		if (t.muster === 'dokument') return DOKUMENT;
		const m = muster[t.muster]; if (!m) throw new Error(`Kein Muster „${t.muster}“`);
		const host = `<div class="muster" data-muster="${t.muster}"${m.app ? ` data-fuer="${m.app}"` : ''}><template shadowrootmode="open"><style>${m.css}</style>${m.html}</template><p>${sicher(t.alt)}</p></div>`;
		return m.app ? `<div class="bedienung">${wahl('App', APPS.map((a) => [a, NAME[a]]))}${wahl('Licht', [['', 'wie das Gerät'], ['hell', 'Hell'], ['dunkel', 'Dunkel']])}</div>${host}<p class="klein noch-nicht" hidden>Styr trägt diese Maße noch nicht. So sähe es damit aus.</p>` : host;
	};
	const plan = kapitel.map(({ titel }) => { if (!KURZ[titel]) throw new Error(`Kein kurzer Name für „${titel}“`); return `<li><a href="#${anker(titel)}">${KURZ[titel]}</a></li>`; }).join('');
	const [erster, ...weitere] = vorn.teile;
	return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bryggers Styleguide</title>
<!-- ERZEUGT von werkzeug/bauen.mjs. Der Text steht in README.md, die Muster in werkzeug/muster.mjs. -->
<style>
${css}
</style>
<style>
${readFileSync(`${HIER}/seite.css`, 'utf8')}</style>
</head>
<body>
<main class="dokument haus">
<header class="kopf"><p class="absender"><span class="zeichen" data-app="bryggers"></span><b>Bryggers</b> für alle, die daran bauen</p><h1>Styleguide</h1><p class="vorspann">${erster.replace(/^<p>|<\/p>$/g, '')}</p></header>
<nav class="plan" aria-label="Kapitel"><ol class="zimmer">${plan}</ol></nav>
<section>${weitere.map(zeig).join('\n')}</section>
${kapitel.map(({ titel, teile }) => `<section id="${anker(titel)}"><h2>${satz(titel)}</h2>\n${teile.map(zeig).join('\n')}</section>`).join('\n')}
<footer class="fuss"><span class="kachel klein" data-app="bryggers"></span><p>Bryggers, 28. Dezember 2026</p><p>Alles auf den Mustern ist erfunden.</p></footer>
</main>
<script>
${readFileSync(`${HIER}/seite.js`, 'utf8')}</script>
</body>
</html>
`;
}
