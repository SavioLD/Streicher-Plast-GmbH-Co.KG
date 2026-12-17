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
- `bilder/` – Logos (streicherplast, Fachkräfte Kompass), Fotos von streicherplast (`fotos/` Originale, `web/` für die Seite)
- `creatives/fachkraefte-kompass/` – Meta-Creatives im Namen vom Fachkräfte Kompass
- `creatives/` – Facebook-Bilder für streicherplast, Werbetexte, Generatoren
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


**Seit 17.12.2026:** Bewerbungen gehen nicht mehr direkt an die Lead Table, sondern zuerst an den Ländle Kompass (Adresse je Stelle in `index.html`, dort unter „Stelle → Einrichtung“ zu sehen). Erst nach der Prüfung im Kompass gehen sie an den Kunden bzw. in die Lead Table. Der Text unten beschreibt die frühere direkte Anbindung.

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

Alle Fotos stammen von streicherplast (streicherplast.de bzw. vom Kunden),
Originale in `bilder/fotos/` (864 × 576 px), komprimierte Web-Versionen in
`bilder/web/` (`python3 bilder/web_versionen.py`).

| Foto | Seite | Creatives |
|------|-------|-----------|
| `verfahrensmechaniker-steuerung.jpg` | Hero-Fotokarte | Motiv „treffer“ |
| `spritzgiessmaschine-2k.jpg` | Bild in der Stellenkarte | – |
| `team-bauteil.jpg` | Galerie „Einblicke“ (groß) | Motiv „check“ |
| `werkzeug-aufspannen.jpg` | Galerie | Motiv „wechsel“ |
| `spritzgiessmaschine.jpg` | Galerie | – |
| `einrichter-charmilles.jpg` | Galerie | Facebook-Titelbild |
| `firmengebaeude.jpg` | Galerie, Hero-Hintergrund (weichgezeichnet) | Facebook-Titelbild (weichgezeichnet) |

Weitere Fotos liegen bereit (`team-gespraech`, `werkzeug-detail`,
`mitarbeiter-schleifen`, `granulat-hand`). Die beiden ursprünglich gelieferten
Bilder (`bilder/streicherplast-*.png`, 481 × 384 px) sind durch die
höher aufgelösten Fassungen ersetzt.

Alle Galeriebilder haben feste Seitenverhältnisse und laden „lazy“ – es
entsteht keine Layoutverschiebung, die Mobile-Laufruhe des Formulars ist
nach dem Einbau erneut geprüft (0 Scroll-Events, 360–414 px).

## Meta-Creatives im Namen vom Fachkräfte Kompass

```bash
node creatives/build-fk.mjs
```

Stil von der-fachkraefte-kompass.com: Nachtblau `#0F1B2D`, Blau `#2B59C3`,
Hellblau `#7FA2F0`, Schrift Plus Jakarta Sans (woff2 in `creatives/fonts/`),
Orbit-Linien, Fotokarten mit versetztem Rahmen, schwebende „Treffer“-Karten,
Hellblau-CTA. Logo: `bilder/fachkraefte-kompass-logo-weiss.svg` (Original-
Wortmarke von der Website). Fotos: ausschließlich streicherplast.

3 Motive × 3 Formate = 9 Dateien in `creatives/fachkraefte-kompass/`:

| Motiv | Ansatz | Story 1080 × 1920 | Post 1080 × 1350 | Quer 1910 × 1000 |
|-------|--------|-------------------|------------------|------------------|
| treffer | Berufsbild direkt: „Verfahrensmechaniker? Hier ist dein Treffer.“ | `treffer-story.png` | `treffer-post.png` | `treffer-quer.png` |
| wechsel | Problem → Lösung: „Dein Job passt nicht mehr? Dieser hier schon.“ | `wechsel-story.png` | `wechsel-post.png` | `wechsel-quer.png` |
| check | Qualifizierer: „Passt das zu dir? 4× Ja? Bewirb dich.“ + die vier K.-o.-Kriterien | `check-story.png` | `check-post.png` | `check-quer.png` |

Jedes Motiv nennt die Hürde (Ausbildung + Erfahrung) – Qualität statt Masse.
Der Build prüft automatisch: nichts läuft über, Abstand zum Rand, und in der
Story liegt aller Text zwischen 270 px und 1540 px (Safe Zone).

Werbetexte (3 Varianten im Namen vom Fachkräfte Kompass, mit jedem Creative
kombinierbar): `creatives/werbetexte.md`.

Meta-Lead-Formular (Instant Form, nur K.-o.-Fragen mit Ja/Nein, Datenschutz-
Hinweis, alles zum Reinkopieren): `creatives/meta-lead-formular.md`.

## Facebook-Seite streicherplast

```bash
node creatives/build-facebook.mjs
```

| Datei | Format |
|-------|--------|
| `creatives/facebook-profilbild.png` | 1080 × 1080, Original-Logo mittig, Rand für den runden Beschnitt |
| `creatives/facebook-titelbild.png` | 1640 × 856, Logo + Claim in der Sicherheitszone 1092 × 616, unten rechts frei |

## Noch zu prüfen

- Analytics-Snippet am Seitenende wie auf der Referenzseite
  (`analytics.laendle-digital.com`, `data-website-id="streicherplast"`):
  ID im Tool anlegen oder Snippet entfernen.
- Kontakt-Adresse für Fragen: `bewerber@streicherplast.de` (aus der
  offiziellen Ausschreibung).
- Die Creatives nennen streicherplast als Arbeitgeber im Text. Soll der
  Kunde in der Anzeige anonym bleiben („Kunststoffbetrieb in Denkingen“),
  sind das die Texte in `MOTIVE` in `creatives/build-fk.mjs`.
