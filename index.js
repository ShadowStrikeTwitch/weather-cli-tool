#!/usr/bin/env node
import { getWeather } from './weather.js';

const city = process.argv[2];

if (!city) {
  console.log('Bitte gib einen Stadtnamen an. Beispiel: node index.js Berlin');
  process.exit(1);
}

// ANSI Farbcodes
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

function getWeatherEmoji(code) {
  const mapping = {
    0: '☀️', // Clear sky
    1: '🌤️', // Mainly clear
    2: '⛅', // Partly cloudy
    3: '☁️', // Overcast
    45: '🌫️', // Fog
    48: '🌫️', // Rime fog
    51: '🌦️', // Drizzle light
    53: '🌦️', // Drizzle moderate
    55: '🌦️', // Drizzle dense
    61: '🌧️', // Rain slight
    63: '🌧️', // Rain moderate
    65: '🌧️', // Rain heavy
    71: '❄️', // Snow slight
    73: '❄️', // Snow moderate
    75: '❄️', // Snow heavy
    80: '🌦️', // Rain showers slight
    81: '🌦️', // Rain showers moderate
    82: '🌦️', // Rain showers violent
    95: '⛈️', // Thunderstorm
    96: '⛈️', // Thunderstorm with hail
    99: '⛈️', // Thunderstorm with heavy hail
  };
  return mapping[code] || '❓';
}

function formatTemp(temp) {
  let color = colors.yellow;
  if (temp <= 10) color = colors.blue;
  if (temp >= 25) color = colors.red;
  return `${color}${temp.toString().padStart(4)}°C${colors.reset}`;
}

console.log(`${colors.gray}Suche Wetterdaten für: ${colors.reset}${colors.bold}${city}...${colors.reset}`);

try {
  const data = await getWeather(city);
  
  // Header Banner
  console.log(`\n${colors.bold}${colors.cyan}╔══════════════════════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}║            WETTERBERICHT: ${data.city.toUpperCase().padEnd(30)} ║${colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}╚══════════════════════════════════════════════════════════╝${colors.reset}\n`);

  // Aktuelle Daten
  console.log(`${colors.bold}AKTUELL:${colors.reset}`);
  console.log(`${colors.gray}Land:       ${colors.reset}${data.country}`);
  console.log(`${colors.gray}Wetter:     ${colors.reset}${getWeatherEmoji(data.weathercode)}`);
  console.log(`${colors.gray}Temperatur: ${colors.reset}${formatTemp(data.temperature)}`);
  console.log(`${colors.gray}Wind:       ${colors.reset}${data.windspeed} km/h`);
  
  // Vorhersage Tabelle
  console.log(`\n${colors.bold}7-TAGE-VORHERSAGE:${colors.reset}\n`);
  
  // Breiten-Definitionen für perfekte Ausrichtung
  const w = {
    day: 12,
    date: 10,
    wetter: 6,
    regen: 5,
    temp: 8
  };

  const head = `${colors.bold}${
    'Wochentag'.padEnd(w.day)} | ${
    'Datum'.padEnd(w.date)} | ${
    'Wetter'.padEnd(w.wetter)} | ${
    'Regen'.padEnd(w.regen)} | ${
    'Max'.padStart(w.temp)} | ${
    'Min'.padStart(w.temp)}${colors.reset}`;
    
  const line = `${colors.gray}${
    '-'.repeat(w.day)} | ${
    '-'.repeat(w.date)} | ${
    '-'.repeat(w.wetter)} | ${
    '-'.repeat(w.regen)} | ${
    '-'.repeat(w.temp)} | ${
    '-'.repeat(w.temp)}${colors.reset}`;
  
  console.log(head);
  console.log(line);

  data.forecast.forEach(day => {
    const dateObj = new Date(day.date);
    const weekday = new Intl.DateTimeFormat('de-DE', { weekday: 'long' }).format(dateObj);
    const emoji = getWeatherEmoji(day.weathercode);
    const emojiCol = `${emoji}    `; // 2 Zellen für Emoji + 4 Leerzeichen = 6 Zellen
    const rain = `${day.precipProb}%`.padStart(w.regen);
    
    // formatTemp liefert z.Zt. 6 sichtbare Zeichen (" 12.3°C")
    // Wir betten es in ein Padding ein, um auf w.temp (8) zu kommen.
    const maxStr = formatTemp(day.maxTemp).padStart(w.temp + 9); // +9 für ANSI-Codes
    const minStr = formatTemp(day.minTemp).padStart(w.temp + 9);

    console.log(
      `${weekday.padEnd(w.day)} | ` +
      `${day.date} | ` +
      `${emojiCol} | ` +
      `${colors.blue}${rain}${colors.reset} | ` +
      `${formatTemp(day.maxTemp).padStart(17)} | ` + // 17 = 8 (temp) + 9 (ANSI)
      `${formatTemp(day.minTemp).padStart(17)}`
    );
  });
  
  console.log(`\n${colors.gray}Datenquelle: Open-Meteo.com (Kein API-Key erforderlich)${colors.reset}\n`);
} catch (error) {
  console.error(`\n${colors.red}${colors.bold}FEHLER:${colors.reset} ${error.message}`);
  process.exit(1);
}
