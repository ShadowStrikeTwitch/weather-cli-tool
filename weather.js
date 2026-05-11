/**
 * Holt Wetterdaten für eine gegebene Koordinate.
 * Da wir für eine Stadt suchen wollen, nutzen wir zuerst den Geocoding-Dienst von Open-Meteo.
 */

export async function getWeather(city) {
  // 1. Geocoding: Stadtname -> Koordinaten
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=de&format=json`;
  const geoRes = await fetch(geoUrl);
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error(`Stadt "${city}" wurde nicht gefunden.`);
  }

  const { latitude, longitude, name, country } = geoData.results[0];

  // 2. Wetterdaten abrufen (inklusive 7-Tage-Vorhersage, Wettercodes und Regenwahrscheinlichkeit)
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max&timezone=auto`;
  const weatherRes = await fetch(weatherUrl);
  const weatherData = await weatherRes.json();

  return {
    city: name,
    country: country,
    temperature: weatherData.current_weather.temperature,
    windspeed: weatherData.current_weather.windspeed,
    weathercode: weatherData.current_weather.weathercode,
    time: weatherData.current_weather.time,
    forecast: weatherData.daily.time.map((t, index) => ({
      date: t,
      maxTemp: weatherData.daily.temperature_2m_max[index],
      minTemp: weatherData.daily.temperature_2m_min[index],
      weathercode: weatherData.daily.weathercode[index],
      precipProb: weatherData.daily.precipitation_probability_max[index]
    }))
  };
}
