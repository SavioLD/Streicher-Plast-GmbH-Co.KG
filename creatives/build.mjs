/* =====================================================================
   CREATIVE-GENERATOR · streicherplast
   ---------------------------------------------------------------------
   Rendert alle Meta-Creatives und die Facebook-Bilder aus HTML/CSS – im
   CI der Karriereseite (gleiche Farben, gleiche Schrift Nunito Sans,
   Original-Logo). Ein Befehl:

     node creatives/build.mjs

   Bildmaterial: ausschließlich bilder/streicherplast-einrichter.png und
   bilder/streicherplast-gebaeude.png (Originale, 481 x 384 px). Verwendet
   werden die Arbeitskopien aus creatives/fotos/ (fotos_vorbereiten.py).
   Logo: bilder/streicherplast-logo.svg, unverändert – nicht nachgebaut,
   nicht eingefärbt, Seitenverhältnis bleibt erhalten.

   Der Build prüft jede Datei: kein Text läuft aus seinem Bereich, und im
   9:16-Format liegt aller Text in der Safe Zone (oben 270 px und unten
   380 px frei). Sonst bricht er mit einer Meldung ab.
   ===================================================================== */

import { createRequire } from 'node:module';
/* Playwright ist global installiert; require() findet es von überall. */
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const b64 = (p, mime) => `data:${mime};base64,${readFileSync(join(ROOT, p)).toString('base64')}`;

const LOGO = b64('bilder/streicherplast-logo.svg', 'image/svg+xml');
const FOTO = {
  einrichter: b64('creatives/fotos/einrichter-2x.jpg', 'image/jpeg'),
  gebaeude:   b64('creatives/fotos/gebaeude-2x.jpg', 'image/jpeg')
};
const FONTS = [600, 700, 800, 900].map(w =>
  `@font-face{font-family:"Nunito Sans";font-weight:${w};font-style:normal;font-display:block;` +
  `src:url(${b64(`creatives/fonts/nunito-sans-latin-${w}-normal.woff2`, 'font/woff2')}) format("woff2")}`).join('\n');

/* ---------- Texte (alle Motive greifen hierauf zu) ---------- */
const T = {
  stelle:   'Verfahrensmechaniker Kunststoff & Kautschuk (m/w/d)',
  alt:      'oder Kunststoff- und Kautschuktechnologe (m/w/d)',
  ort:      'Denkingen',
  benefits: ['Tolles Team', 'Gute Gemeinschaft', 'Gleitzeit', 'Betriebliche Altersvorsorge'],
  muss: [
    'Ausbildung als Verfahrensmechaniker Kunststoff- und Kautschuktechnik oder Kunststoff- und Kautschuktechnologe',
    'Einschlägige Berufserfahrung',
    'Gute Deutschkenntnisse in Wort und Schrift',
    'Führerschein'
  ]
};

/* ---------- Icons (Linien-Icons wie auf der Seite) ---------- */
const I = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  team:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  herz:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  uhr:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  schild:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>'
};
const BEN_ICON = [I.team, I.herz, I.uhr, I.schild];

/* ---------- CI (identisch mit dem :root-Block in index.html) ---------- */
const CSS = `
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
:root{--slate-900:#1c2833;--slate-800:#253443;--slate-700:#34495c;--slate-300:#b7c5d3;--slate-soft:#e7edf3;
  --brand:#990a2c;--brand-dark:#7a0823;--brand-light:#f08da3;--ink:#1f2c38}
body{background:#000}
.c{position:relative;overflow:hidden;font-family:"Nunito Sans",sans-serif;color:#fff;
   background:linear-gradient(160deg,#131c25 0%,#1d2a37 52%,#2b3f50 100%);-webkit-font-smoothing:antialiased}
.c::before{content:"";position:absolute;width:1900px;height:1900px;border-radius:50%;left:-1180px;top:-520px;
   border:2px solid rgba(255,255,255,.055);box-shadow:0 0 0 90px rgba(255,255,255,.018)}
.glow{position:absolute;width:900px;height:900px;right:-380px;bottom:-420px;border-radius:50%;
   background:radial-gradient(circle,rgba(153,10,44,.42) 0%,rgba(153,10,44,0) 68%)}
.in{position:absolute;display:flex;flex-direction:column}
.logo{display:inline-flex;align-self:flex-start;background:#fff;border-radius:20px;padding:18px 26px;box-shadow:0 14px 40px rgba(0,0,0,.3)}
.logo img{height:74px;width:auto;display:block}
.top{display:flex;justify-content:space-between;align-items:center}
.pill{display:inline-flex;align-items:center;gap:12px;font-size:21px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;
   color:#dbe4ec;background:rgba(20,30,39,.55);border:1.5px solid rgba(255,255,255,.2);padding:12px 20px;border-radius:999px;backdrop-filter:blur(6px)}
.pill i{width:12px;height:12px;border-radius:50%;background:#e2365f;box-shadow:0 0 0 5px rgba(226,54,95,.3)}
.photo{position:relative;border-radius:28px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.42)}
.photo img{width:100%;height:100%;object-fit:cover;display:block}
.photo .tag{position:absolute;left:22px;bottom:22px;background:var(--brand);color:#fff;font-size:22px;font-weight:800;
   letter-spacing:.06em;text-transform:uppercase;padding:10px 18px;border-radius:10px}
.kicker{font-size:24px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:var(--brand-light)}
h1{font-weight:900;line-height:1.04;letter-spacing:-.01em;color:#fff}
.alt{font-size:28px;font-weight:700;color:var(--slate-300);margin-top:12px;line-height:1.3}
.lead{font-size:31px;font-weight:700;color:#dfe7ee;line-height:1.35}
.chips{display:flex;flex-wrap:wrap;gap:12px}
.chip{display:inline-flex;align-items:center;gap:10px;font-size:25px;font-weight:800;color:#fff;background:rgba(255,255,255,.09);
   border:1.5px solid rgba(255,255,255,.2);padding:11px 20px;border-radius:999px}
.chip svg{width:22px;height:22px;color:var(--brand-light)}
.qual{display:flex;align-items:center;gap:12px;font-size:23px;font-weight:800;color:var(--slate-300)}
.qual b{color:#fff}
.qual svg{width:24px;height:24px;color:var(--brand-light);flex:0 0 auto}
.cta{display:flex;align-items:center;justify-content:space-between;gap:20px;background:var(--brand);border-radius:22px;
   padding:26px 30px 26px 36px;box-shadow:0 18px 44px rgba(153,10,44,.5)}
.cta b{display:block;font-size:37px;font-weight:900;line-height:1.1}
.cta small{display:block;font-size:22px;font-weight:700;color:#fbdbe3;margin-top:6px}
.cta .arr{flex:0 0 72px;height:72px;border-radius:50%;background:#fff;color:var(--brand);display:grid;place-items:center}
.cta .arr svg{width:36px;height:36px}
.card{background:#fff;color:var(--ink);border-radius:26px;padding:30px 32px;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.card h3{font-size:24px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#6c7d8f;margin-bottom:16px}
.row{display:flex;gap:18px;align-items:flex-start;font-size:28px;font-weight:800;line-height:1.28;color:var(--ink)}
.row + .row{margin-top:16px;padding-top:16px;border-top:1.5px solid #e3e9ef}
.row .ck{flex:0 0 42px;height:42px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;margin-top:-2px}
.row .ck svg{width:24px;height:24px}
.bgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ben{display:flex;align-items:center;gap:16px;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.16);border-radius:20px;padding:20px 20px}
.ben .ic{flex:0 0 58px;height:58px;border-radius:14px;background:#fff;color:var(--brand);display:grid;place-items:center}
.ben .ic svg{width:30px;height:30px}
.ben b{font-size:26px;font-weight:800;line-height:1.2}
.fade{position:absolute;left:0;right:0}
.bleed{position:absolute;inset:0 0 auto 0;border-radius:0;box-shadow:none;-webkit-mask-image:linear-gradient(180deg,#000 0%,#000 52%,rgba(0,0,0,.55) 74%,transparent 100%);mask-image:linear-gradient(180deg,#000 0%,#000 52%,rgba(0,0,0,.55) 74%,transparent 100%)}
`;

/* ---------- Bausteine ---------- */
const logo = () => `<span class="logo"><img src="${LOGO}" alt=""></span>`;
const pill = t => `<span class="pill"><i></i>${t}</span>`;
const chips = list => `<div class="chips">${list.map(t => `<span class="chip">${I.check}${t}</span>`).join('')}</div>`;
const cta = (b, s) => `<div class="cta safe"><span><b>${b}</b><small>${s}</small></span><span class="arr">${I.arrow}</span></div>`;
const qual = () => `<div class="qual safe">${I.check}<span><b>Ausbildung + Berufserfahrung</b> vorausgesetzt</span></div>`;
const benGrid = () => `<div class="bgrid safe">${T.benefits.map((t, i) => `<div class="ben"><span class="ic">${BEN_ICON[i]}</span><b>${t}</b></div>`).join('')}</div>`;

/* ---------------------------------------------------------------------
   MOTIVE – drei unterschiedliche Ansätze, alle mit Stellenbezeichnung
   und Qualifikationshürde (Qualität vor Masse):
     stelle   – Stelle direkt ansprechen, Foto Einrichter
     check    – Qualifizierer: die vier K.-o.-Kriterien als Checkliste
     aufgaben – Berufsbild + Benefits ("Rüsten. Einrichten. Optimieren.")
   --------------------------------------------------------------------- */
const MOTIVE = {
  stelle: {
    '4x5': () => `
      <div class="glow"></div>
      <div class="in" style="inset:58px 60px 60px">
        <div class="top">${logo()}${pill('Wir stellen ein')}</div>
        <div class="photo" style="height:560px;margin-top:34px"><img src="${FOTO.einrichter}" style="object-position:40% 30%"><span class="tag">${T.ort} · Vollzeit</span></div>
        <h1 class="safe" style="font-size:64px;margin-top:36px">${T.stelle}</h1>
        <p class="alt safe">${T.alt}</p>
        <div style="margin-top:24px">${chips(['Tolles Team', 'Gleitzeit', 'Betriebl. Altersvorsorge'])}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · Ausbildung + Erfahrung vorausgesetzt')}</div>
      </div>`,
    '9x16': () => `
      <div class="photo bleed" style="height:1180px"><img src="${FOTO.einrichter}" style="object-position:38% 30%"></div>
      <div class="fade" style="top:640px;height:560px;background:linear-gradient(180deg,rgba(19,28,37,0) 0%,rgba(19,28,37,.55) 100%)"></div>
      <div class="glow" style="bottom:-200px"></div>
      <div class="in" style="left:64px;right:64px;top:280px;bottom:380px">
        <div class="top">${logo()}${pill('Wir stellen ein')}</div>
        <div style="margin-top:auto">
          <p class="kicker safe">${T.ort} · Vollzeit · 40 Std.</p>
          <h1 class="safe" style="font-size:70px;margin-top:14px">${T.stelle}</h1>
          <p class="alt safe">${T.alt}</p>
          <div style="margin-top:26px">${chips(['Tolles Team', 'Gleitzeit', 'Betriebl. Altersvorsorge'])}</div>
          <div style="margin-top:34px">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · Ausbildung + Erfahrung vorausgesetzt')}</div>
        </div>
      </div>`
  },

  check: {
    '4x5': () => `
      <div class="glow"></div>
      <div class="in" style="inset:58px 60px 60px">
        <div class="top">${logo()}${pill(T.ort)}</div>
        <div class="photo" style="height:250px;margin-top:32px"><img src="${FOTO.gebaeude}" style="object-position:50% 55%"></div>
        <p class="kicker safe" style="margin-top:34px">Verfahrensmechaniker (m/w/d) gesucht</p>
        <h1 class="safe" style="font-size:76px;margin-top:8px">Passt das zu dir?</h1>
        <div class="card safe" style="margin-top:26px">
          ${T.muss.map(t => `<div class="row"><span class="ck">${I.check}</span><span>${t}</span></div>`).join('')}
        </div>
        <div style="margin-top:auto">${cta('4× Ja? Dann sollten wir reden.', 'In 60 Sek. bewerben · ohne Lebenslauf')}</div>
      </div>`,
    '9x16': () => `
      <div class="photo bleed" style="height:900px"><img src="${FOTO.gebaeude}" style="object-position:50% 40%"></div>
      <div class="glow" style="bottom:-200px"></div>
      <div class="in" style="left:64px;right:64px;top:280px;bottom:380px">
        <div class="top">${logo()}${pill(T.ort)}</div>
        <div style="margin-top:auto">
          <p class="kicker safe">Verfahrensmechaniker (m/w/d) gesucht</p>
          <h1 class="safe" style="font-size:84px;margin-top:10px">Passt das zu dir?</h1>
          <div class="card safe" style="margin-top:30px">
            ${T.muss.map(t => `<div class="row"><span class="ck">${I.check}</span><span>${t}</span></div>`).join('')}
          </div>
          <div style="margin-top:34px">${cta('4× Ja? Dann sollten wir reden.', 'In 60 Sek. bewerben · ohne Lebenslauf')}</div>
        </div>
      </div>`
  },

  aufgaben: {
    '4x5': () => `
      <div class="glow"></div>
      <div class="in" style="inset:58px 60px 60px">
        <div class="top">${logo()}${pill('Wir stellen ein')}</div>
        <div style="display:flex;gap:30px;align-items:stretch;margin-top:36px">
          <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
            <h1 class="safe" style="font-size:66px;line-height:1.02">Rüsten.<br>Einrichten.<br>Optimieren.</h1>
            <p class="alt safe" style="font-size:26px;margin-top:16px">Als Verfahrensmechaniker Kunststoff &amp; Kautschuk (m/w/d) in ${T.ort}</p>
          </div>
          <div class="photo" style="flex:0 0 400px;height:440px"><img src="${FOTO.einrichter}" style="object-position:62% 40%"></div>
        </div>
        <p class="lead safe" style="margin-top:30px">Selbstständig an modernen Spritzgießanlagen – und mit einem Team, das zusammenhält.</p>
        <div style="margin-top:24px">${benGrid()}</div>
        <div style="margin-top:auto">${cta('Jetzt bewerben', 'In 60 Sek. · ohne Lebenslauf · Erfahrung vorausgesetzt')}</div>
      </div>`,
    '9x16': () => `
      <div class="photo bleed" style="height:1000px"><img src="${FOTO.einrichter}" style="object-position:58% 30%"></div>
      <div class="glow" style="bottom:-200px"></div>
      <div class="in" style="left:64px;right:64px;top:280px;bottom:380px">
        <div class="top">${logo()}${pill('Wir stellen ein')}</div>
        <div style="margin-top:auto">
          <h1 class="safe" style="font-size:80px;line-height:1.02">Rüsten.<br>Einrichten.<br>Optimieren.</h1>
          <p class="alt safe" style="margin-top:14px">Als Verfahrensmechaniker Kunststoff &amp; Kautschuk (m/w/d) in ${T.ort}</p>
          <div style="margin-top:28px">${benGrid()}</div>
          <div style="margin-top:32px">${cta('Jetzt bewerben', 'In 60 Sek. · ohne Lebenslauf · Erfahrung vorausgesetzt')}</div>
        </div>
      </div>`
  }
};

const FORMATE = { '4x5': [1080, 1350], '9x16': [1080, 1920] };

/* ---------- Facebook-Seite ---------- */
const FACEBOOK = {
  /* 1080 x 1080, Facebook schneidet rund: Logo mittig, viel Rand */
  'facebook-profilbild': { w: 1080, h: 1080, html: () => `
    <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#ffffff 0%,#ffffff 52%,#e9eef3 100%)"></div>
    <div style="position:absolute;inset:0;display:grid;place-items:center"><img id="fbLogo" src="${LOGO}" style="width:780px;height:auto;display:block"></div>` },

  /* 1640 x 856, Sicherheitszone 1092 x 616 mittig (x 274–1366, y 120–736), unten rechts frei */
  'facebook-titelbild': { w: 1640, h: 856, html: () => `
    <div style="position:absolute;inset:-40px;background:url(${FOTO.gebaeude}) center 40%/cover;filter:blur(18px) saturate(.55);opacity:.42"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(100deg,rgba(19,28,37,.96) 0%,rgba(24,35,46,.9) 45%,rgba(36,52,66,.72) 100%)"></div>
    <div class="glow" style="right:auto;left:-420px;bottom:-520px"></div>
    <div class="in safe-fb" style="left:300px;top:168px;width:610px">
      ${logo()}
      <h1 style="font-size:60px;margin-top:34px">Hinter allem steht der Mensch.</h1>
      <p class="lead" style="font-size:27px;margin-top:16px;color:#cfdae4">Präzise Kunststoffspritzgussteile aus ${T.ort} – vom Formenbau bis zur Serie. Ein Unternehmen der aichele GROUP.</p>
      <div style="margin-top:26px">${pill('Karriere bei streicherplast')}</div>
    </div>
    <div class="photo safe-fb" style="position:absolute;left:950px;top:168px;width:390px;height:311px"><img src="${FOTO.einrichter}" style="object-position:45% 35%"></div>` }
};

/* ---------------------------------------------------------------------
   RENDERN + PRÜFEN
   --------------------------------------------------------------------- */
const page = (w, h, inner) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${CSS}</style></head>
  <body><div class="c" style="width:${w}px;height:${h}px">${inner}</div></body></html>`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 1 });
const p = await ctx.newPage();
const fehler = [];

async function render(name, w, h, inner, checks) {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(page(w, h, inner), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(150);
  const probleme = await p.evaluate(checks);
  probleme.forEach(x => fehler.push(`${name}: ${x}`));
  await p.locator('.c').screenshot({ path: join(HERE, `${name}.png`) });
  console.log(`${probleme.length ? '✗' : '✓'} creatives/${name}.png  ${w}×${h}`);
}

/* Prüft: Inhalt sprengt seinen Container nicht; im 9:16 liegt Text in der Safe Zone */
const checksFor = (fmt) => new Function(`
  const out = [], H = document.querySelector('.c').clientHeight;
  document.querySelectorAll('.in').forEach(el => { if (el.scrollHeight > el.clientHeight + 1) out.push('Inhalt zu hoch (' + el.scrollHeight + ' > ' + el.clientHeight + ')'); });
  document.querySelectorAll('.safe').forEach(el => { const r = el.getBoundingClientRect();
    if (r.bottom > H - ${fmt === '9x16' ? 380 : 40}) out.push('Text unter der Safe Zone: ' + el.textContent.trim().slice(0, 30));
    ${fmt === '9x16' ? "if (r.top < 270) out.push('Text über der Safe Zone: ' + el.textContent.trim().slice(0, 30));" : ''} });
  return out;`);

for (const [motiv, formate] of Object.entries(MOTIVE)) {
  for (const [fmt, html] of Object.entries(formate)) {
    const [w, h] = FORMATE[fmt];
    await render(`${motiv}-${fmt}`, w, h, html(), checksFor(fmt));
  }
}

await render('facebook-profilbild', 1080, 1080, FACEBOOK['facebook-profilbild'].html(), () => {
  /* Logo muss mit Rand komplett im runden Ausschnitt liegen (Radius 540) */
  const r = document.getElementById('fbLogo').getBoundingClientRect(), cx = 540, cy = 540, rand = 60;
  const ecken = [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]];
  return ecken.some(([x, y]) => Math.hypot(x - cx, y - cy) > 540 - rand) ? ['Logo ragt in den runden Beschnitt'] : [];
});
await render('facebook-titelbild', 1640, 856, FACEBOOK['facebook-titelbild'].html(), () => {
  const out = [];
  document.querySelectorAll('.safe-fb').forEach(el => { const r = el.getBoundingClientRect();
    if (r.left < 274 || r.right > 1366 || r.top < 120 || r.bottom > 736) out.push('außerhalb der Sicherheitszone: ' + el.textContent.trim().slice(0, 30));
    if (r.right > 1150 && r.bottom > 600) out.push('liegt im Button-Bereich unten rechts'); });
  return out;
});

await browser.close();
if (fehler.length) { console.error('\nFEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log('\nAlle Dateien geprüft: Text in den Safe Zones, nichts läuft über.');
