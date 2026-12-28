// Nimmt die Bilder für README.md aus styleguide.html auf:   node werkzeug/bauen.mjs && node werkzeug/bilder.mjs
// Je Muster vier Fassungen, breit und schmal, hell und dunkel, doppelt so fein wie gezeigt, der Grund durchsichtig. Dauert rund zehn Sekunden.
// Braucht Playwright. Es liegt schon in den Repos der Apps daneben, von dort wird es genommen.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { WURZEL } from './quellen.mjs';

const woher = ['styr', 'pleje', 'vink', 'kvit', 'hus'].map((a) => resolve(WURZEL, '..', a, 'app/package.json')).find((p) => existsSync(p) && existsSync(p.replace('package.json', 'node_modules/playwright')));
if (!woher) throw new Error('Playwright fehlt: In einem der App-Repos daneben `npm ci` laufen lassen.');
const { chromium } = createRequire(woher)('playwright');

const ZIEL = `${WURZEL}/bilder`, FASSUNGEN = [['', 1360, 2], ['-schmal', 390, 3]].flatMap(([s, w, f]) => ['hell', 'dunkel'].map((l) => ({ s, w, f, l })));
/** Die Zimmer haben hell und dunkel dieselben Farben, dort genügt eine Fassung. */
const NUR_EINS = ['familie'];
const gebraucht = [...readFileSync(`${WURZEL}/README.md`, 'utf8').matchAll(/bilder\/([\w-]+\.webp)/g)].map((m) => m[1]);

mkdirSync(ZIEL, { recursive: true });
for (const alt of readdirSync(ZIEL)) if (!gebraucht.includes(alt)) rmSync(`${ZIEL}/${alt}`);
const b = await chromium.launch(), fertig = [];
try {
	await Promise.all(FASSUNGEN.map(async ({ s: schmal, w, f, l }) => {
		const s = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: f, colorScheme: l === 'hell' ? 'light' : 'dark', reducedMotion: 'reduce' });
		await s.goto(`file://${WURZEL}/styleguide.html`);
		// Auf GitHub steht das Bild auf dem Grund von GitHub, nicht auf Papier.
		await s.addStyleTag({ content: 'body { background: none !important } .plan, .bedienung { display: none !important } .haus { display: block !important; max-width: 992px !important }' });
		await s.evaluate(() => document.fonts.ready);
		for (const n of await s.locator('.muster').evaluateAll((m) => m.map((x) => x.dataset.muster))) {
			if (NUR_EINS.includes(n) && l === 'dunkel') continue;
			const png = (await s.locator(`[data-muster="${n}"]`).screenshot({ omitBackground: true })).toString('base64');
			// Chromium schreibt WebP selbst, ein eigenes Werkzeug braucht es dafür nicht.
			const webp = await s.evaluate(async (d) => { const i = new Image(); i.src = `data:image/png;base64,${d}`; await i.decode(); const c = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }); c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', 0.9).split(',')[1]; }, png);
			const datei = `${n}${schmal}${NUR_EINS.includes(n) ? '' : `-${l}`}.webp`;
			writeFileSync(`${ZIEL}/${datei}`, Buffer.from(webp, 'base64')); fertig.push([datei, Math.round((webp.length * 0.75) / 1024)]);
		}
		await s.close();
	}));
} finally { await b.close(); }
console.log(fertig.sort().map(([n, k]) => `${n} ${k} kB`).join('\n'));
const fehlt = gebraucht.filter((g) => !fertig.some(([n]) => n === g)), zuviel = fertig.filter(([n]) => !gebraucht.includes(n)).map(([n]) => n);
console.log(`${fertig.length} Bilder, zusammen ${fertig.reduce((n, [, k]) => n + k, 0)} kB${fehlt.length ? `\nFEHLT: ${fehlt.join(', ')}` : ''}${zuviel.length ? `\nNICHT IN DER README: ${zuviel.join(', ')}` : ''}`);
if (fehlt.length || zuviel.length) process.exitCode = 1;
