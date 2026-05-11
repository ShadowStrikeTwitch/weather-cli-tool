import test from 'node:test';
import assert from 'node:assert';
import { getWeather } from './weather.js';

test('getWeather holt erfolgreich Daten für eine Stadt', async (t) => {
  // Wir nutzen hier die echte API für die Demo, 
  // in einer echten Produktiv-Umgebung würden wir fetch mocken.
  const data = await getWeather('Hamburg');
  
  assert.strictEqual(typeof data.city, 'string');
  assert.ok(data.temperature !== undefined);
  assert.strictEqual(data.city, 'Hamburg');
  assert.ok(Array.isArray(data.forecast));
  assert.strictEqual(data.forecast.length, 7);
  assert.ok(data.forecast[0].maxTemp !== undefined);
});

test('getWeather wirft Fehler bei unbekannter Stadt', async (t) => {
  await assert.rejects(
    () => getWeather('EineStadtDieEsNichtGibt12345'),
    { message: /nicht gefunden/ }
  );
});
