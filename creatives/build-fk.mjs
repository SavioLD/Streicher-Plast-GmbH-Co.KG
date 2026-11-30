/* =====================================================================
   META-CREATIVES IM NAMEN VOM FACHKRÄFTE KOMPASS
   ---------------------------------------------------------------------
   Stelle:  Verfahrensmechaniker Kunststoff & Kautschuk (m/w/d)
            bei streicherplast in Denkingen
   Stil:    der-fachkraefte-kompass.com – Nachtblau #0F1B2D, Blau #2B59C3,
            Hellblau #7FA2F0, Schrift Plus Jakarta Sans, Orbit-Linien,
            Fotokarten mit versetztem Rahmen und schwebenden Info-Karten
   Bilder:  ausschließlich Fotos von streicherplast (bilder/fotos/)
   Logo:    bilder/fachkraefte-kompass-logo-weiss.svg (Original-Wortmarke)

     node creatives/build-fk.mjs

   Je Motiv drei Formate:
     story  1080 × 1920  (9:16)  – Text nur zwischen 270 px und 1540 px
     post   1080 × 1350  (4:5)
     quer   1910 × 1000  (1,91:1)
   Der Build prüft Überlauf, Ränder und die Story-Safe-Zone und bricht
   bei einem Fehler ab.
   ===================================================================== */

import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const OUT  = join(HERE, 'fachkraefte-kompass');
const b64 = (p, mime) => `data:${mime};base64,${readFileSync(join(ROOT, p)).toString('base64')}`;

const LOGO = b64('bilder/fachkraefte-kompass-logo-weiss.svg', 'image/svg+xml');
const foto = n => b64(`bilder/fotos/${n}.jpg`, 'image/jpeg');
const FONTS = [500, 600, 700, 800].map(w =>
  `@font-face{font-family:"Plus Jakarta Sans";font-weight:${w};font-style:normal;font-display:block;` +
  `src:url(${b64(`creatives/fonts/plus-jakarta-sans-latin-${w}-normal.woff2`, 'font/woff2')}) format("woff2")}`).join('\n');

/* ---------- Icons ---------- */
const I = {
  ok:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/></svg>',
  hak:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  pfeil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  uhr:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  team:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
};

/* ---------------------------------------------------------------------
   MOTIVE – drei Ansätze, jede Variante nennt Stelle und Hürde
   (Ausbildung + Erfahrung) – Qualität statt Masse.
   --------------------------------------------------------------------- */
const MOTIVE = {
  /* 1 · Berufsbild direkt, Kompass-Logik "Treffer" */
  treffer: {
    pill: 'Jobangebot · Denkingen',
    h1a: 'Verfahrens&shy;mechaniker?', h1b: 'Hier ist dein Treffer.',
    sub: 'Kunststoff &amp; Kautschuk (m/w/d) bei streicherplast – mit tollem Team, Gleitzeit und betrieblicher Altersvorsorge.',
    foto: 'verfahrensmechaniker-steuerung', pos: '42% 45%', posQuer: '80% 40%',
    karte: { art: 'treffer', label: 'Neuer Treffer', text: 'Verfahrensmechaniker · Denkingen · Gleitzeit' },
    stempel: true,
    checks: ['Tolles Team', 'Gleitzeit', 'Altersvorsorge'],
    cta: 'Jetzt in 60 Sek. bewerben', ctaKlein: 'Ohne Lebenslauf · Ausbildung + Erfahrung vorausgesetzt',
    gr: { story: 100, post: 84, quer: 82 }
  },
  /* 2 · Problem → Lösung, Kompass-Signatur "Dein Job passt nicht mehr?" */
  wechsel: {
    pill: 'Verfahrensmechaniker (m/w/d)',
    h1a: 'Dein Job passt nicht mehr?', h1b: 'Dieser hier schon.',
    sub: 'Werkzeuge rüsten, Anlagen einrichten, Prozesse optimieren – bei streicherplast in Denkingen.',
    foto: 'werkzeug-aufspannen', pos: '62% 32%',
    karte: { art: 'weiss', titel: 'Gleitzeit &amp; Altersvorsorge', text: 'Tolles Team, gute Gemeinschaft' },
    stempel: true,
    checks: ['Ohne Lebenslauf', 'In 60 Sekunden', 'Persönliche Rückmeldung'],
    cta: 'Jetzt wechseln', ctaKlein: 'In 60 Sek. bewerben · Ausbildung + Erfahrung vorausgesetzt',
    gr: { story: 100, post: 78, quer: 82 }
  },
  /* 3 · Qualifizierer: die vier K.-o.-Kriterien */
  check: {
    pill: 'Verfahrensmechaniker (m/w/d) · Denkingen',
    h1a: 'Passt das zu dir?', h1b: '4× Ja? Bewirb dich.',
    foto: 'team-bauteil', pos: '40% 38%',
    karte: { art: 'treffer', label: 'Gesucht bei streicherplast', text: 'Verfahrensmechaniker (m/w/d)' },
    liste: [
      'Ausbildung als Verfahrensmechaniker Kunststoff- und Kautschuktechnik oder Kunststoff- und Kautschuktechnologe',
      'Einschlägige Berufserfahrung',
      'Gute Deutschkenntnisse in Wort und Schrift',
      'Führerschein'
    ],
    cta: 'Jetzt in 60 Sek. bewerben', ctaKlein: 'Ohne Lebenslauf · persönliche Rückmeldung',
    gr: { story: 96, post: 84, quer: 82 }
  }
};

/* ---------- Stil (Werte aus marke.css / style.css von der-fachkraefte-kompass.com) ---------- */
const CSS = `
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000}
.c{position:relative;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#fff;-webkit-font-smoothing:antialiased;
  background:radial-gradient(1100px 900px at 88% 22%,rgba(43,89,195,.38),rgba(43,89,195,0) 62%),
             radial-gradient(900px 800px at -10% 105%,rgba(127,162,240,.14),rgba(127,162,240,0) 60%),#0F1B2D}
.orbit{position:absolute;border-radius:50%;border:2px solid rgba(127,162,240,.15);transform:translate(-50%,-50%);pointer-events:none}
.in{position:absolute;display:flex;flex-direction:column}
.logo{display:block;height:46px;width:auto}
.logochip{position:absolute;z-index:4;background:rgba(15,27,45,.88);border:2px solid rgba(127,162,240,.3);border-radius:18px;padding:18px 24px;backdrop-filter:blur(8px)}
.logochip .logo{height:40px}
.pill{display:inline-flex;align-self:flex-start;align-items:center;gap:12px;border:2px solid rgba(127,162,240,.45);background:rgba(15,27,45,.55);
  color:#A9C0F6;padding:12px 22px;border-radius:999px;font-size:21px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.pill i{width:10px;height:10px;border-radius:50%;background:#7FA2F0;box-shadow:0 0 0 5px rgba(127,162,240,.22)}
h1{font-weight:800;letter-spacing:-.035em;line-height:.98;color:#fff;-webkit-hyphens:manual;hyphens:manual}
h1 .hl{display:block;color:#7FA2F0}
.sub{font-size:29px;font-weight:500;line-height:1.42;color:#C9D3E1}
.media{position:relative}
.frame{position:absolute;inset:30px -30px -30px 30px;border:2px solid rgba(127,162,240,.4);border-radius:42px}
.ph{position:relative;width:100%;height:100%;border-radius:38px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.55);background:#18273F}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,27,45,0) 55%,rgba(15,27,45,.35) 100%)}
.tk{position:absolute;z-index:3;display:flex;align-items:center;gap:18px;background:rgba(24,39,63,.97);border:2px solid rgba(127,162,240,.5);
  border-radius:22px;padding:20px 26px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.tk .dot{flex:0 0 18px;height:18px;border-radius:50%;background:#3CCF91;box-shadow:0 0 0 7px rgba(60,207,145,.22)}
.tk small{display:block;font-size:17px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:#A9C0F6}
.tk b{display:block;font-size:26px;font-weight:800;margin-top:4px;white-space:nowrap}
.wk{position:absolute;z-index:3;display:flex;align-items:center;gap:18px;background:#fff;color:#0F1B2D;border-radius:22px;padding:20px 26px 20px 20px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.wk .ic{flex:0 0 64px;height:64px;border-radius:16px;background:#2B59C3;color:#fff;display:grid;place-items:center}
.wk .ic svg{width:32px;height:32px}
.wk b{display:block;font-size:27px;font-weight:800;white-space:nowrap}
.wk span{display:block;font-size:20px;font-weight:500;color:#4A5568;margin-top:2px;white-space:nowrap}
.stempel{position:absolute;z-index:3;width:196px;height:196px;border-radius:50%;background:#2B59C3;border:7px solid #0F1B2D;outline:2px solid rgba(127,162,240,.6);
  display:grid;place-items:center;text-align:center;transform:rotate(-12deg);box-shadow:0 20px 44px rgba(0,0,0,.45)}
.stempel span{font-size:22px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;line-height:1.1}
.stempel b{display:block;font-size:30px;letter-spacing:-.01em;text-transform:none}
.checks{display:flex;flex-wrap:wrap;gap:14px 28px}
.ck{display:inline-flex;align-items:center;gap:11px;font-size:26px;font-weight:700;color:#fff;white-space:nowrap}
.ck svg{width:32px;height:32px;color:#7FA2F0}
.cta{display:flex;align-items:center;justify-content:space-between;gap:22px;background:#7FA2F0;color:#0F1B2D;border-radius:22px;padding:24px 26px 24px 34px;
  box-shadow:0 20px 50px rgba(127,162,240,.35)}
.cta b{display:block;font-size:37px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.cta small{display:block;font-size:20px;font-weight:600;color:#1F3150;margin-top:6px}
.cta .arr{flex:0 0 74px;height:74px;border-radius:50%;background:#0F1B2D;color:#7FA2F0;display:grid;place-items:center}
.cta .arr svg{width:36px;height:36px}
.liste{background:rgba(24,39,63,.92);border:2px solid rgba(127,162,240,.32);border-radius:30px;padding:10px 30px;box-shadow:0 30px 70px rgba(0,0,0,.4)}
.zeile{display:flex;align-items:flex-start;gap:20px;padding:22px 0;font-size:28px;font-weight:700;line-height:1.3}
.zeile + .zeile{border-top:2px solid rgba(127,162,240,.16)}
.zeile .n{flex:0 0 46px;height:46px;border-radius:50%;background:#7FA2F0;color:#0F1B2D;display:grid;place-items:center;margin-top:-4px}
.zeile .n svg{width:26px;height:26px}
`;

/* ---------- Bausteine ---------- */
const orbits = (cx, cy, radii) => radii.map(r => `<div class="orbit" style="left:${cx}px;top:${cy}px;width:${r * 2}px;height:${r * 2}px"></div>`).join('');
const pill = t => `<span class="pill"><i></i>${t}</span>`;
const h1 = (m, size) => `<h1 class="txt" style="font-size:${size}px">${m.h1a}<span class="hl">${m.h1b}</span></h1>`;
const checks = m => `<div class="checks txt">${m.checks.map(t => `<span class="ck">${I.ok}${t}</span>`).join('')}</div>`;
const cta = m => `<div class="cta txt"><span><b>${m.cta}</b><small>${m.ctaKlein}</small></span><span class="arr">${I.pfeil}</span></div>`;
const liste = (m, fs) => `<div class="liste txt">${m.liste.map(t => `<div class="zeile" style="font-size:${fs}px"><span class="n">${I.hak}</span><span>${t}</span></div>`).join('')}</div>`;
const karte = (k, style) => k.art === 'treffer'
  ? `<div class="tk txt" style="${style}"><span class="dot"></span><span><small>${k.label}</small><b>${k.text}</b></span></div>`
  : `<div class="wk txt" style="${style}"><span class="ic">${I.uhr}</span><span><b>${k.titel}</b><span>${k.text}</span></span></div>`;
const stempel = style => `<div class="stempel txt" style="${style}"><span>Ohne<b>Lebenslauf</b></span></div>`;
const media = (m, style, extra = '', pos = m.pos) =>
  `<div class="media" style="${style}"><div class="frame"></div><div class="ph"><img src="${foto(m.foto)}" style="object-position:${pos}"></div>${extra}</div>`;

/* ---------------------------------------------------------------------
   LAYOUTS je Format
   --------------------------------------------------------------------- */
const LAYOUT = {
  story: m => m.liste ? `
      ${orbits(860, 360, [260, 420, 600])}
      ${media(m, 'position:absolute;left:64px;right:94px;top:150px;height:470px',
        karte(m.karte, 'left:-14px;bottom:-40px'))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:690px;bottom:380px">
        ${pill(m.pill)}
        <div style="margin-top:22px">${h1(m, m.gr.story)}</div>
        <div style="margin-top:28px">${liste(m, 25)}</div>
        <div style="margin-top:auto">${cta(m)}</div>
      </div>` : `
      ${orbits(860, 420, [260, 430, 620])}
      ${media(m, 'position:absolute;left:64px;right:94px;top:150px;height:600px',
        karte(m.karte, 'left:-14px;bottom:-44px') + (m.stempel ? stempel('right:-34px;top:140px') : ''))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:836px;bottom:380px">
        ${pill(m.pill)}
        <div style="margin-top:20px">${h1(m, m.gr.story)}</div>
        <p class="sub txt" style="margin-top:16px;font-size:27px">${m.sub}</p>
        <div style="margin-top:22px">${checks(m)}</div>
        <div style="margin-top:auto">${cta(m)}</div>
      </div>`,

  post: m => m.liste ? `
      ${orbits(900, 330, [220, 360, 520])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Denkingen')}</div>
        ${media(m, 'height:270px;margin:34px 30px 0 0', karte(m.karte, 'right:-14px;bottom:-34px'))}
        <div style="margin-top:54px">${h1(m, m.gr.post)}</div>
        <div style="margin-top:24px">${liste(m, 24)}</div>
        <div style="margin-top:auto">${cta(m)}</div>
      </div>` : `
      ${orbits(880, 760, [240, 400, 580])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Denkingen')}</div>
        <div style="margin-top:40px">${h1(m, m.gr.post)}</div>
        <p class="sub txt" style="margin-top:18px;font-size:26px">${m.sub}</p>
        ${media(m, 'flex:1;min-height:300px;margin:34px 30px 54px 0',
          karte(m.karte, 'left:-14px;bottom:-34px') + (m.stempel ? stempel('right:-30px;top:-34px;width:176px;height:176px') : ''))}
        ${cta(m)}
      </div>`,

  quer: m => m.liste ? `
      ${orbits(1450, 420, [280, 450, 640])}
      <div class="in" style="left:96px;top:70px;bottom:70px;width:920px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:30px">${pill(m.pill)}</div>
        <div style="margin-top:20px">${h1(m, m.gr.quer)}</div>
        <div style="margin-top:24px">${liste(m, 23)}</div>
        <div style="margin-top:auto">${cta(m)}</div>
      </div>
      ${media(m, 'position:absolute;left:1110px;top:110px;width:690px;height:700px', karte(m.karte, 'left:-60px;bottom:80px'))}` : `
      ${orbits(1450, 470, [280, 450, 640])}
      <img class="logo" src="${LOGO}" style="position:absolute;left:96px;top:78px">
      <div class="in" style="left:96px;top:150px;bottom:70px;width:920px;justify-content:center">
        ${pill(m.pill)}
        <div style="margin-top:24px">${h1(m, m.gr.quer)}</div>
        <p class="sub txt" style="margin-top:20px;font-size:28px;max-width:860px">${m.sub}</p>
        <div style="margin-top:26px">${checks(m)}</div>
        <div style="margin-top:44px">${cta(m)}</div>
      </div>
      ${media(m, 'position:absolute;left:1110px;top:110px;width:690px;height:680px',
        karte(m.karte, 'left:-70px;bottom:70px') + (m.stempel ? stempel('right:-40px;top:-40px') : ''), m.posQuer || m.pos)}`
};

const FORMATE = { story: [1080, 1920], post: [1080, 1350], quer: [1910, 1000] };

/* ---------------------------------------------------------------------
   RENDERN + PRÜFEN
   --------------------------------------------------------------------- */
const html = (w, h, inner) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${CSS}</style></head>
  <body><div class="c" style="width:${w}px;height:${h}px">${inner}</div></body></html>`;

const check = (fmt, W, H) => new Function(`
  const out = [];
  document.querySelectorAll('.in').forEach(el => { if (el.scrollHeight > el.clientHeight + 1) out.push('Inhalt zu hoch (' + el.scrollHeight + ' > ' + el.clientHeight + ')'); });
  document.querySelectorAll('.txt').forEach(el => { const r = el.getBoundingClientRect(), t = el.textContent.trim().slice(0, 28);
    if (r.left < 30 || r.right > ${W} - 30 || r.top < 30 || r.bottom > ${H} - 30) out.push('zu nah am Rand: ' + t);
    ${fmt === 'story' ? "if (r.top < 270 || r.bottom > 1540) out.push('außerhalb der Story-Safe-Zone: ' + t);" : ''} });
  document.querySelectorAll('.cta,.tk b,.wk b,.pill,.ck').forEach(el => { if (el.scrollWidth > el.clientWidth + 1) out.push('Text abgeschnitten: ' + el.textContent.trim().slice(0, 28)); });
  return out;`);

const browser = await chromium.launch();
const p = await (await browser.newContext({ deviceScaleFactor: 1 })).newPage();
const fehler = [];
for (const [name, m] of Object.entries(MOTIVE)) {
  for (const [fmt, [w, h]] of Object.entries(FORMATE)) {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(html(w, h, LAYOUT[fmt](m)), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(120);
    const probleme = await p.evaluate(check(fmt, w, h));
    probleme.forEach(x => fehler.push(`${name}-${fmt}: ${x}`));
    await p.locator('.c').screenshot({ path: join(OUT, `${name}-${fmt}.png`) });
    console.log(`${probleme.length ? '✗' : '✓'} creatives/fachkraefte-kompass/${name}-${fmt}.png  ${w}×${h}`);
  }
}
await browser.close();
if (fehler.length) { console.error('\nFEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log('\nAlle 9 Creatives geprüft: nichts läuft über, Story-Text in der Safe Zone.');
