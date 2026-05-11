# Weather CLI Tool 🌤️

Ein elegantes Kommandozeilen-Tool für aktuelle Wetterdaten und 7-Tage-Vorhersagen, geschrieben in Node.js.

## Features
- **Aktuelle Wetterdaten:** Sofortiger Überblick über Temperatur, Wind und Wetterlage.
- **7-Tage-Vorhersage:** Detaillierte Tabelle mit Wochentagen, Regenwahrscheinlichkeit und Min/Max-Temperaturen.
- **Farbiges Terminal-UI:** Intuitive farbliche Hervorhebung von Temperaturen und schicke Emojis.
- **Kein API-Key erforderlich:** Nutzt die Open-Meteo API.
- **Robust:** Inklusive automatisierter Tests.

## Installation

Stelle sicher, dass [Node.js](https://nodejs.org/) (Version 18 oder höher) installiert ist.

1. Klone das Repository oder kopiere die Dateien.
2. Navigiere in den Ordner:
   ```bash
   cd weather-cli-tool
   ```

## Nutzung

Starte das Tool einfach mit einem Stadtnamen als Argument:

```bash
node index.js Berlin
```

Für Städte mit Leerzeichen verwende Anführungszeichen:
```bash
node index.js "New York"
```

## Tests ausführen

Das Projekt nutzt den nativen Node.js Test-Runner:

```bash
node --test
```

## Technologien
- **JavaScript (ESM)**
- **Node.js** (Fetch API, Test Runner)
- **Open-Meteo API** (Geocoding & Forecast)
