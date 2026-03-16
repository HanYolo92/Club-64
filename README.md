# ClubSuite – PWA (Option A)

Dies ist ein **komplettes, lauffähiges PWA-Template** für Club-/Kegelverwaltung.

## Features
- Mitgliederverwaltung
- Clubabende/Termine + Anwesenheit, Punkte, Strafen, Getränke, Notizen
- Finanzen (Einnahmen/Ausgaben, CSV-Export)
- Umfragen
- Archiv (Bilder/Dokumente)
- Einstellungen (Clubname)
- Offline-fähig (Service Worker)
- Installierbar (PWA, Manifest)
- **Nur lokale Daten** via IndexedDB (kein Server notwendig)

## Deployment auf GitHub Pages
1. Repository erstellen (öffentlich)
2. Dateien hochladen
3. Settings → Pages → Branch: `main`, Folder: `/` → Save
4. Öffne die angezeigte URL (z.B. `https://DEINNAME.github.io/club-app/`)
5. Auf iPad Safari: Teilen → *Zum Home-Bildschirm*

> Hinweis: Das Manifest und der Service Worker sind für Subpfade vorbereitet (`start_url: "."`).

## Lokaler Start
```bash
python3 -m http.server 8080
```
Dann `http://localhost:8080` im Browser öffnen.

## Lizenz
Dieses Template ist frei nutzbar. Bitte verwende eigene Logos/Marken.
