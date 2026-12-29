# JARVIS ULTIMATE – GitHub-Projekt

Dies ist die überarbeitete Frontend-/PWA-Grundlage unseres JARVIS-Projekts. Sie ist bewusst ehrlich als **Prototyp mit lokalen Grundfunktionen** gekennzeichnet.

## Bereits enthalten

- Futuristische, responsive Oberfläche
- Chat-Oberfläche mit bewusst begrenzten lokalen Antworten (Datum, Uhrzeit, Anzahl Notizen/Aufgaben)
- Browser-Sprachausgabe mit Auswahl einer verfügbaren Systemstimme
- Optionale Spracheingabe über die Web Speech API (Browser-/Geräteabhängig, kann Internet benötigen)
- Profil und manuelle Sprachwahl Deutsch / Englisch (UK)
- Lokale Notizen und Aufgabenlisten über `localStorage`
- Bestätigungsdialog vor dem Löschen lokaler Einträge
- PWA-Grundgerüst und Service Worker für App-Shell-Caching
- Verbindungsstatus und Offline-Hinweise

## Noch NICHT implementiert

Diese Punkte sind Projektziele, keine bereits verfügbaren Funktionen:

- Kein echtes KI-Sprachmodell / kein Ollama-Backend
- Keine garantierte Offline-Spracherkennung
- Kein dauerhaftes „Hey JARVIS“ im Hintergrund
- Keine geräteübergreifende Synchronisierung
- Keine echte Windows-Steuerung oder Dateiverwaltung
- Keine nativen Android-/iOS-Apps
- Keine automatische PC-zu-Handy-KI-Übergabe
- Keine echte Film-Originalstimme oder geklonte Stimme

Die Sprachausgabe verwendet eine auf dem Gerät verfügbare Systemstimme. Die gewünschte britisch-elegante, ruhige, eigenständige JARVIS-Stimme muss später durch eine passende lizenzierte Stimme umgesetzt werden. Die Originalstimme aus den Marvel-Filmen wird nicht kopiert.

## Lokal testen

1. ZIP entpacken.
2. `index.html` in einem aktuellen Browser öffnen.
3. Für Service Worker und installierbare PWA-Funktionen über HTTPS oder einen lokalen Entwicklungsserver öffnen.

Optional mit Node.js:
```bash
npx serve .
```
Dann die angezeigte lokale Adresse im Browser öffnen.

## Auf GitHub Pages veröffentlichen

1. Repository auf GitHub öffnen.
2. Dateien und Ordner aus diesem Projekt in den Repository-Hauptordner hochladen.
3. Änderungen committen.
4. Unter **Settings → Pages** `Deploy from a branch` wählen.
5. Branch `main` und Ordner `/(root)` einstellen.
6. Die von GitHub angezeigte Pages-Adresse öffnen.

## Empfohlene spätere Architektur

- **Frontend/PWA:** gemeinsame Oberfläche für Browser und installierbare Web-App.
- **Windows-Desktop:** Electron oder eine vergleichbare Desktop-Hülle.
- **Lokale KI:** Ollama auf dem Desktop-PC; Modellwahl abhängig von RAM, CPU/GPU und Lizenz.
- **Backend:** lokaler Dienst mit Authentifizierung; keine geheimen API-Schlüssel im Frontend.
- **Fernzugriff:** privates VPN wie Tailscale, PC muss eingeschaltet und online sein.
- **Offline-Mobilbetrieb:** lokale Gerätefunktionen und optional ein geeignetes kleines Modell; abhängig von Geräteleistung und Speicher.
- **Sprache:** separate Offline-STT/TTS-Komponenten; Wakeword nur dort, wo Betriebssystem und Energiebedarf es zulassen.
- **Synchronisierung:** später verschlüsselt, mit Konfliktbehandlung und klarer Gerätefreigabe.

## Sicherheit

- Niemals Passwörter, private Schlüssel oder API-Tokens in dieses öffentliche Repository committen.
- `localStorage` ist nicht verschlüsselt und nur für nicht sensible Prototypdaten gedacht.
- Kritische Aktionen müssen im späteren Backend erneut autorisiert werden; ein Frontend-Dialog allein ist keine Sicherheitsgrenze.
- Datei-, System- und Nachrichtenaktionen benötigen explizite Berechtigungen und server-/geräte-seitige Prüfungen.

## Kosten und Grenzen

Die Oberfläche und lokale Grundfunktionen können kostenlos betrieben werden. Ein vollständig unbegrenzter, leistungsfähiger Online-KI-Dienst ohne Kosten ist nicht garantiert. Lokale KI vermeidet API-Gebühren, benötigt aber geeignete Hardware und Strom.
