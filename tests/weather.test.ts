import assert from 'node:assert/strict';
import test from 'node:test';
import { parseWeather } from '../lib/weather.ts';

const now = 1_800_000_000;
const current = { time: now - 600, temperature_2m: 21.7, weather_code: 0 };

test('reads a current observation', () => {
  assert.deepEqual(parseWeather({ current }, now), { temperature: 22, condition: 'Clear' });
});

test('refuses old observations instead of presenting them as live', () => {
  assert.equal(parseWeather({ current: { ...current, time: now - 3 * 60 * 60 } }, now), null);
});

test('refuses incomplete answers', () => {
  assert.equal(parseWeather({}, now), null);
  assert.equal(parseWeather({ current: { time: now } }, now), null);
});
