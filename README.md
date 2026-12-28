# JARVIS – GitHub Pages Edition

Diese Version läuft ausschließlich als statische Website auf GitHub Pages. Du brauchst weder Python noch eine lokale Installation oder einen Server.

## Enthalten
- Futuristisches responsives Dashboard
- Chat-Oberfläche mit fest eingebauten Befehlen
- Browser-Spracherkennung (Chrome/Edge, Mikrofonfreigabe erforderlich)
- Deutsche Sprachausgabe; wählt eine männlich klingende deutsche Stimme, falls im Browser verfügbar
- Uhrzeit, Datum, Websuche, Google und YouTube

## Auf GitHub veröffentlichen – nur mit dem Browser

1. Melde dich bei [GitHub](https://github.com/) an und erstelle ein neues Repository, z. B. `jarvis-assistant`.
2. Lade `index.html`, `style.css`, `script.js` und `README.md` in das Stammverzeichnis des Repositories hoch.
3. Öffne im Repository **Settings → Pages**.
4. Unter **Build and deployment** wähle **Deploy from a branch**.
5. Wähle den Branch `main` und den Ordner `/(root)`, dann **Save**.
6. Warte auf die Veröffentlichung. Die Website-Adresse erscheint im Pages-Bereich, normalerweise `https://DEIN-NUTZERNAME.github.io/jarvis-assistant/`.

Offizielle Anleitung: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Wichtig: Grenzen von GitHub Pages

GitHub Pages hostet statische Dateien. Es führt keinen Python-/Node-Server aus und kann keine privaten API-Schlüssel geheim halten. Deshalb bietet diese reine GitHub-Version integrierte Browser-Befehle, aber kein vollwertiges ChatGPT-Gehirn und keine Fernsteuerung deines Windows-PCs. Ein KI-Modell lässt sich ergänzen, wenn du einen separaten Backend-Dienst mit geschütztem API-Schlüssel verwendest.

Die Spracherkennung nutzt die Web Speech API und ist browserabhängig. Chrome oder Edge werden empfohlen. Die männliche Stimme ist nicht garantiert; die verfügbaren Stimmen kommen vom Browser/Betriebssystem.
