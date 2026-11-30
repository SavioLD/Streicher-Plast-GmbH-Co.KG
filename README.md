# streicherplast – Karriereseite

Recruiting-Landingpage der **streicherplast GmbH + Co. KG**, Denkingen.
Ausgeschrieben ist **ausschließlich** die Stelle
**Verfahrensmechaniker Kunststoff- und Kautschuktechnik / Kunststoff- und
Kautschuktechnologe (m/w/d)**. Es gibt keine weiteren Positionen, keine
Initiativbewerbung und keine Links auf andere Vakanzen.

Aufbau und Sektionen 1:1 nach der ALWA-Seite (`saviold.github.io/alwa-gmbh`):
Topbar → Hero → Trust-Band → Stelle → Benefits → Ablauf → Mid-CTA →
Bewerbung → FAQ → Footer, dazu der Sticky-CTA auf dem Handy.

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt)
- `bilder/` – Original-Logo, Favicon und die beiden Original-Fotos
- `creatives/` – Meta-Creatives, Facebook-Bilder, Werbetexte und der Generator
- `.nojekyll` – GitHub Pages liefert die Dateien 1:1 aus

## Live schalten (GitHub Pages)

Repo-Settings → **Pages** → Source: **Deploy from a branch**, Branch `main`, `/ (root)`.

## CI

Alle Farben und die Schrift stehen **nur** im `:root`-Block oben in `index.html`.

| Token | Wert | Herkunft |
|-------|------|----------|
| `--brand` | `#990a2c` | Bordeaux, aus dem Original-Logo und dem Website-Stylesheet |
| `--anthrazit` | `#1d1d1b` | Schriftzug im Logo |
| `--slate-900` … `--slate-soft` | `#1c2833` … `#e7edf3` | blau-graue Flächen (Hero, Footer, Icons, Hintergründe) |
| `--f-display` / `--f-body` | Nunito Sans | dieselbe Schrift wie auf streicherplast.de |

Logo: `bilder/streicherplast-logo.svg` ist das **unveränderte** Original von
streicherplast.de (rot/schwarz). Auf dunklem Grund steht es auf einer weißen
Fläche, weil es keine helle Logo-Variante gibt. Es wird nicht eingefärbt.

## Die Stelle

Aufgaben und Anforderungen stammen wörtlich aus dem Auftrag und decken sich mit
der offiziellen Stellenausschreibung (40 Std./Woche, Einstieg zum
nächstmöglichen Zeitpunkt). Benefits: **gute Gemeinschaft, tolles Team,
Gleitzeit, betriebliche Altersvorsorge**. Laut Ausschreibung ist die
Altersvorsorge ein Gruppenvertrag mit Arbeitgeberzuschuss. Ergänzt sind zwei
Karten mit Fakten von der Website: moderne Technik (Spritzguss bis 800 g,
1K/2K, Insert, eigener Formenbau) und die aichele GROUP im Rücken.

Bewusst **nicht** behauptet, weil nicht belegt: „unbefristet“, Schichtmodell,
Gehalt.

## Vorfilterung (Screening)

Eine Frage pro Schritt, danach die Kontaktdaten: **6 Schritte**. Weil es nur
eine Stelle gibt, entfällt der Auswahl-Schritt.

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Abgeschlossene Ausbildung | **Pflicht** | Verfahrensmechaniker Kunststoff- und Kautschuktechnik **oder** Kunststoff- und Kautschuktechnologe |
| 2 | Berufserfahrung im Beruf | **Pflicht** | mehr als 3 J. · 1–3 J. · unter 1 J. (K.-o. nur bei „noch keine“) |
| 3 | Deutsch in Wort und Schrift | **Pflicht** | Muttersprache/sehr gut · gut |
| 4 | Führerschein Klasse B | **Pflicht** | Ja |
| 5 | MS-Office-Kenntnisse | optional | sicher · Grundkenntnisse |

**Logik**

- **Pflichtfrage nicht erfüllt** → die Bewerbung endet sofort, keine weiteren
  Schritte. Es folgt ein freundlicher Hinweis, welche Voraussetzung fehlt, und
  dass das Profil aktuell nicht passt. Es werden keine anderen Stellen
  angeboten. **Nichts geht an die Lead Table.**
- **Optionale Frage nicht erfüllt** → der Bewerber kommt normal weiter. Die
  Antwort wird übertragen, und im Feld `nicht_erfuellt` steht
  „MS-Office-Grundkenntnisse“ (sonst „–“).

Konfiguration im `<script>` unter `var QUESTIONS` (`pflicht:true/false`).
Welche Antwort als erfüllt gilt, steht am Radio-Input als `data-ok="1"`. Wer
z. B. bei der Berufserfahrung mindestens 1 Jahr verlangen will, entfernt bei
Option C das `data-ok="1"`.

**Nicht als eigene Frage abgefragt:** „zuverlässiges und selbstständiges
Arbeiten“ und „Teamfähigkeit“. Bei einer Selbstauskunft antwortet jeder mit
Ja, und mehr als 5 Fragen sind nicht vorgesehen. Beide Punkte stehen als
Voraussetzung in der Stellenbeschreibung und gehören ins Gespräch.

Kein Lebenslauf-Upload, keine Dateianhänge. Keine Fragen zu Alter, Herkunft,
Gesundheit, Religion oder Familienstand (AGG).

## Mobile Laufruhe

Beim Schrittwechsel wechseln nur Klassen. Es gibt **kein** `window.scrollTo`,
**kein** `scrollIntoView`, **kein** `focus()`, keinen Reload und keinen
Hash-Sprung. Die Formularhöhe wird beim Laden an einer unsichtbaren Kopie
gemessen. Dabei zählt die höchste Ansicht (alle Fragen, Kontakt, Erfolg,
Abbruch), und dieser Wert wird als Mindesthöhe gesetzt. Neu gemessen wird nur,
wenn sich die Breite ändert (Handy drehen), nie beim Schrittwechsel. Ein
Fehlerhinweis legt sich über das Formular und verschiebt nichts.

Geprüft in Chromium mit Touch-Emulation, Frage 1 bis Bestätigung mit echtem
Absenden:

| Viewport | Scroll-Events | scrollY | Formularhöhe | Weiter-Button | Karte sichtbar bis |
|----------|---------------|---------|--------------|---------------|--------------------|
| 360 × 640 | 0 | konstant | 511 px, konstant | fix | 632 / 640 px |
| 375 × 667 | 0 | konstant | 511 px, konstant | fix | 632 / 667 px |
| 390 × 844 | 0 | konstant | 489 px, konstant | fix | 610 / 844 px |
| 414 × 896 | 0 | konstant | 489 px, konstant | fix | 611 / 896 px |

Jeder Schritt passt damit komplett ins Bild, ohne dass man scrollen muss.
Außerdem geprüft: Antwort antippen und gleich „Weiter“ springt nur einen
Schritt weiter, „Zurück“ behält die Auswahl.

## Lead Table

Kachel `tableID 6b0d90f31143fec01c7dc088` (customerID `6b0d90cb1143fec01c7d7dc4`),
URL in `index.html` unter `WEBHOOK_URL`.

Feldnamen wie bei den bestehenden Kacheln derselben Agentur (ALWA, Schanbacher):
`vorname`, `nachname`, `telefon` und `email` als Standardfelder, alles Weitere
als Zusatzfelder. **Jedes Feld genau einmal**, Vor- und Nachname getrennt,
**kein** `name`, `fullname` oder `vollstaendiger_name`:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max@beispiel.de",
  "stelle": "Verfahrensmechaniker Kunststoff- und Kautschuktechnik / Kunststoff- und Kautschuktechnologe (m/w/d)",
  "qualifikation": "Abgeschlossene Ausbildung als Verfahrensmechaniker Kunststoff- und Kautschuktechnik",
  "berufserfahrung": "Mehr als 3 Jahre Berufserfahrung",
  "deutschkenntnisse": "Muttersprache oder sehr gut",
  "fuehrerschein": "Ja, Führerschein Klasse B vorhanden",
  "ms_office": "Grundkenntnisse in MS Office",
  "nicht_erfuellt": "–",
  "datum": "30.11.2026",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriere-Landingpage streicherplast",
  "seite": "https://…"
}
```

Gesendet wird **nur** eine vollständige, qualifizierte Bewerbung.
Bei einem HTTP-Fehler wird **nicht** ein zweites Mal gesendet, damit keine
Dubletten entstehen. Nur bei einem Netzwerk- oder CORS-Problem gibt es einen
einmaligen Versuch ohne Preflight.

**Testeintrag (30.11.2026):** über die Seite abgeschickt, mit „Max“ /
„Mustermann-TEST“, `0151 23456789` und `max.mustermann.test@beispiel.de`.
Antwort: HTTP 200, Lead-ID `6b0d94e55ecd054553e8c3de`. Der Payload enthielt
15 Felder; Vorname, Nachname, Telefon und E-Mail kamen je genau einmal vor.
Bitte in der Kachel prüfen und danach löschen.

## Bildmaterial

| Datei | verwendet für |
|-------|---------------|
| `bilder/streicherplast-logo.svg` | Topbar, Hero, Footer, alle Creatives, Facebook (Original, unverändert) |
| `bilder/streicherplast-einrichter.png` | Fotokarte im Hero (Desktop), Creatives `stelle` und `aufgaben`, Facebook-Titelbild |
| `bilder/streicherplast-gebaeude.png` | weichgezeichneter Hero-Hintergrund, Creative `check`, Facebook-Titelbild (weichgezeichnet) |

Beide Fotos sind nur **481 × 384 px**. Die Originale bleiben unverändert;
`creatives/fotos_vorbereiten.py` erzeugt daraus 2,25-fach vergrößerte
Arbeitskopien (Lanczos + leichte Nachschärfung) in `creatives/fotos/`. Die
Layouts sind so angelegt, dass die Fotos möglichst wenig vergrößert werden
(Fotokarten statt Vollflächen, weiche Ausblendung im 9:16-Format).
Liegen die Fotos in höherer Auflösung vor: Datei in `bilder/` mit gleichem
Namen ersetzen, beide Skripte erneut ausführen.

## Creatives (Meta Ads) + Facebook-Seite

Alles in `creatives/`, gerendert mit einem Befehl:

```bash
node creatives/build.mjs
```

Gleiche Farben, gleiche Schrift (Nunito Sans liegt als woff2 in
`creatives/fonts/`), Original-Logo – Seite, Creatives und Facebook wirken als
ein Auftritt. Der Build prüft jede Datei automatisch (kein Text läuft über,
9:16-Text in der Safe Zone: oben 270 px und unten 380 px frei; Facebook:
Sicherheitszone und Button-Bereich) und bricht sonst ab.

| Datei | Format | Ansatz |
|-------|--------|--------|
| `stelle-4x5.png` / `stelle-9x16.png` | 1080 × 1350 / 1080 × 1920 | Stelle direkt, Benefits, Hürde „Ausbildung + Erfahrung vorausgesetzt“ |
| `check-4x5.png` / `check-9x16.png` | 1080 × 1350 / 1080 × 1920 | Qualifizierer: die vier K.-o.-Kriterien als Checkliste – filtert auf Qualität |
| `aufgaben-4x5.png` / `aufgaben-9x16.png` | 1080 × 1350 / 1080 × 1920 | Berufsbild „Rüsten. Einrichten. Optimieren.“ + vier Benefits |
| `facebook-profilbild.png` | 1080 × 1080 | Original-Logo mittig, mit Rand für den runden Beschnitt |
| `facebook-titelbild.png` | 1640 × 856 | Logo + Claim in der Sicherheitszone 1092 × 616, unten rechts frei |

Werbetexte (3 Varianten, mit jedem Creative kombinierbar):
`creatives/werbetexte.md`.

## Noch zu prüfen

- Analytics-Snippet am Seitenende wie auf der Referenzseite
  (`analytics.laendle-digital.com`, `data-website-id="streicherplast"`):
  ID im Tool anlegen oder Snippet entfernen.
- Kontakt-Adresse für Fragen: `bewerber@streicherplast.de` (aus der
  offiziellen Ausschreibung).
- Claim im Facebook-Titelbild „Hinter allem steht der Mensch.“ ist das
  Leitmotiv der aichele GROUP von der Karriereseite – bei Bedarf in
  `creatives/build.mjs` ändern.
