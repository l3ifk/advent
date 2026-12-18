# Weihnachtsrätsel 🎄

Ein kleiner Adventskalender fürs Handy: 24 Türchen, 24 Rätsel, fallender Schnee.
Kein Build-Schritt, kein Framework – nur `index.html`, `styles.css`, `app.js` und `riddles.js`.
Läuft direkt auf GitHub Pages.

## Was er kann

- **24 individuelle Türchen** – jedes mit eigener Farbwelt, Muster und Weihnachtsmotiv.
- **Türchen öffnen sich nach Datum**: am 1. Dezember das erste, am 12. Dezember die ersten zwölf. Zukünftige Türchen bleiben zu.
- **5 Versuche pro Rätsel**. Ab dem fünften Fehlversuch erscheint der Tipp-Button.
- **Gelöste Türchen** bekommen ein goldenes Siegel mit Häkchen.
- **Fortschritt bleibt lokal** (localStorage) – pro Gerät und Saison.
- **Schneefall** auf Canvas, Rücksicht auf `prefers-reduced-motion`.
- Antworten liegen im Quelltext nur als SHA-256-Hash, nicht im Klartext.

## Lokal ansehen

```bash
cd advent
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Veröffentlichung

Die Seite ist live: **https://l3ifk.github.io/advent/**

GitHub Pages baut den Branch `gh-pages` (Root). Nach Änderungen auf `main` also
beide Branches aktualisieren:

```bash
git push origin main
git push origin main:gh-pages
```

Alternativ in **Settings → Pages** die Quelle auf `main` / `/ (root)` umstellen –
dann genügt ein Push auf `main`.

GitHub Pages braucht nach einem Push manchmal bis zu zehn Minuten, bis der neue
Stand an allen Edge-Standorten ankommt. Bei Änderungen an `styles.css`, `app.js`
oder `riddles.js` außerdem die `?v=`-Nummer in `index.html` erhöhen – so holen
sich Browser und CDN garantiert die neue Datei.

## Datumslogik & Testmodi

Im Dezember richtet sich die Freischaltung nach dem aktuellen Tag
(Türchen 1–24, ab dem 25. sind alle offen). Im Januar bleibt der Kalender offen,
von Februar bis November ist er geschlossen und wartet auf den 1. Dezember.

Zum Testen:

| URL | Wirkung |
| --- | --- |
| `?day=12` | simuliert den 12. Dezember (eigener Demo-Fortschritt) |
| `?preview` | alle 24 Türchen offen (eigener Demo-Fortschritt) |

Der Demo-Fortschritt wird getrennt vom echten gespeichert.

## Türchen anpassen

Alle Inhalte stehen in `riddles.js`. Pro Türchen:

```js
{
  day: 1,
  icon: "🎄",                 // Emoji auf dem Türchen
  c1: "#0e3a2c", c2: "#1f6b4f", accent: "#b9e8c9",  // Farben
  pattern: "stripes",         // dots | stripes | chevron | snow | grid | rays | waves | checks
  tilt: -4,                   // leichte Drehung des Motivs
  question: "…",
  hint: "…",
  explanation: "…",
  reveal: "…",                // Anzeige-Antwort, leicht verschleiert
  check: ["…"]                // SHA-256-Hashes aller akzeptierten Antworten
}
```

Neue Antwort-Varianten hashen:

```bash
python3 tools/make_hash.py Handtuch Frotteehandtuch Badetuch
```

Das Skript gibt `check`-Hashes und den passenden `reveal`-Wert aus.
Wichtig: Die Normalisierung (Kleinschreibung, `ä → ae`, keine Sonderzeichen)
muss zu `normalize()` in `app.js` passen – das Skript nutzt dieselbe Logik.

## Struktur

```
index.html          Aufbau, Dialog, Toast
styles.css          Design, Türchen-Muster, Animationen
app.js              Datumslogik, Versuche, Tipps, Speicherung, Schnee
riddles.js          alle 24 Rätsel + Hashes
manifest.webmanifest  App-Manifest für den Home-Screen
icon-180.png        Apple-Touch-Icon
icon-512.png        Icon für Android & Co.
tools/make_hash.py  Hilfsskript für neue Antworten
```

## Lösungen (Spoiler)

<details>
<summary>Alle 24 Antworten anzeigen</summary>

1. Zahn
2. Schuh
3. Säge
4. Trommel
5. Klavier
6. Kanne
7. Kamin
8. Kerze
9. Schach
10. Drachen
11. Monopoly
12. Morgen
13. Zeit
14. Wissen
15. Erinnerung
16. R
17. Handschuh
18. Spiegel
19. Hoffnung
20. Traum
21. Zukunft
22. Angst
23. Pinsel
24. Stille

</details>
