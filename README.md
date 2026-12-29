# JARVIS ULTIMATE – erste GitHub-Version

Diese Version ist ein **Frontend-Prototyp** für das JARVIS-Projekt. Sie enthält:
- futuristische Oberfläche
- Texteingabe und einfache lokale Antworten (Datum, Uhrzeit, Begrüßung)
- Browser-Sprachausgabe
- optionale Spracheingabe über die Browser-Spracherkennung
- manuelle Sprachwahl Deutsch/Englisch
- Profil-Einstellungen für persönliche Anrede und Du/Sie
- PWA-Grundgerüst für installierbare Web-App-Funktionen

## Wichtig: Was diese Version noch NICHT kann
- Keine echte ChatGPT-/LLM-Intelligenz: Es gibt noch kein KI-Backend.
- Kein verlässliches „Hey JARVIS“ im Hintergrund.
- Keine garantierte Offline-Spracherkennung. Die Web Speech API ist browser- und geräteabhängig und nutzt häufig Online-Dienste.
- Keine vollwertige lokale Offline-KI.
- Noch keine echten getrennten Konten/Benutzerprofile zwischen Geräten.
- Keine Windows-Steuerung.

Diese Funktionen werden in weiteren Entwicklungsstufen ergänzt. API-Schlüssel dürfen niemals in `script.js` oder anderen öffentlich veröffentlichten GitHub-Dateien gespeichert werden.

## Auf GitHub Pages veröffentlichen
1. Öffne dein Repository `jarvis-assistant`.
2. Lade die Dateien aus diesem ZIP in den Hauptordner hoch.
3. Wenn GitHub fragt, bestätige das Ersetzen der vorhandenen Dateien.
4. Öffne **Settings → Pages** und prüfe, dass `main` und `/(root)` eingestellt sind.
5. Öffne die angezeigte Pages-Adresse.

## Lokaler Test
Du kannst `index.html` testweise im Browser öffnen. Für Service Worker/PWA-Funktionen ist HTTPS (z. B. GitHub Pages) erforderlich.

## Geplante Architektur
1. Frontend (dieses Projekt)
2. Sicheres Backend für Online-KI (API-Schlüssel nur serverseitig)
3. Native Hintergrundkomponente für Wake Word und lokale Spracherkennung
4. Lokale KI-Laufzeit für Offline-Antworten
5. Benutzerprofile und Berechtigungen
