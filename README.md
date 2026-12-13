# LifeTracker

Habit- und Ernährungstracker als PWA (Vanilla JS, Tailwind, Chart.js). Daten liegen ausschließlich im `localStorage` des Geräts.

## Projektstruktur

| Datei/Ordner | Zweck |
|---|---|
| `index.html` | die gesamte App |
| `manifest.json`, `sw.js` | PWA-Manifest und Service Worker |
| `css/tailwind.css` | vorab gebautes Tailwind-CSS (nicht von Hand editieren) |
| `vendor/`, `fonts/`, `icons/` | Chart.js, Inter (woff2), App-Icons |
| `scripts/` | Skripte für Icons und Vendor-Dateien |
| `.github/workflows/pages.yml` | Deployment auf GitHub Pages |

## Lokal testen

```bash
npm install                 # einmalig
python3 -m http.server 8080 # oder: npm run serve
```

Dann `http://localhost:8080` öffnen. Der Service Worker läuft auf `localhost` auch ohne HTTPS.

**Tailwind-CSS neu bauen** (nötig, sobald du in `index.html` neue Tailwind-Klassen verwendest):

```bash
npm run build:css
```

Weitere Skripte: `npm run build:icons` (Icons neu erzeugen), `npm run build:vendor` (Chart.js/Schrift aus `node_modules` kopieren).

> Hinweis: Der Ordner liegt in iCloud Drive. `node_modules` ist per `.gitignore` ausgeschlossen, kann aber das iCloud-Syncen verlangsamen. Notfalls das Projekt außerhalb von iCloud ablegen.

## Änderungen veröffentlichen

1. Änderungen machen und lokal prüfen.
2. **Version erhöhen**: `CACHE_VERSION` in `sw.js` (z. B. `v1` → `v2`) und `APP_VERSION` in `index.html`.
3. Falls CSS betroffen: `npm run build:css`.
4. `git add -A && git commit -m "…" && git push` – GitHub Actions veröffentlicht automatisch (Reiter *Actions* zeigt den Status).

## Einmaliges Setup GitHub Pages

1. Auf github.com ein neues Repository anlegen (z. B. `lifetracker`), **ohne** README/.gitignore.
2. Lokal: `git remote add origin https://github.com/<DEIN-NAME>/lifetracker.git && git push -u origin main`
3. Im Repo: *Settings → Pages → Build and deployment → Source: **GitHub Actions***.
4. Nach dem ersten Workflow-Lauf ist die App unter `https://<DEIN-NAME>.github.io/lifetracker/` erreichbar.

Hinweis: GitHub Pages ist bei privaten Repos nur mit bezahltem Plan verfügbar; die veröffentlichte Seite ist in jedem Fall öffentlich erreichbar.

## Auf dem iPhone installieren

1. Die Seiten-URL in **Safari** öffnen.
2. Teilen-Symbol → **„Zum Home-Bildschirm"** → Hinzufügen.
3. App über das Icon starten.

## Daten & Backups

Die installierte App hat einen **eigenen Speicher, getrennt von Safari**. Daten aus Safari sind in der Home-Bildschirm-App also nicht vorhanden. Übertragen geht über *Einstellungen → Export* in Safari und *Import* in der installierten App. Mache regelmäßig einen Export als Backup – iOS kann Website-Daten löschen (z. B. wenn die App lange nicht genutzt wird oder Speicher knapp ist). Der API-Key ist nicht im Export enthalten.

## Neue Version erzwingen

Die App holt `index.html` bei Internetverbindung immer frisch und lädt bei einem Update einmal neu. Wenn trotzdem noch die alte Version läuft (Version steht unten in den Einstellungen):

1. App im App-Wechsler vollständig schließen und neu öffnen (ggf. zweimal).
2. Prüfen, ob `CACHE_VERSION` in `sw.js` erhöht und gepusht wurde und der Actions-Lauf grün ist.
3. Letzter Ausweg: **Vorher exportieren!** Dann Einstellungen → Safari → Erweitert → Websitedaten → Seite entfernen bzw. App vom Home-Bildschirm löschen und neu hinzufügen, anschließend importieren.
