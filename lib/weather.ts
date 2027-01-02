export interface Weather {
  temperature: number;
  condition: string;
}

interface OpenMeteoResponse {
  current?: { time?: number; temperature_2m?: number; weather_code?: number };
}

const MAX_AGE_SECONDS = 2 * 60 * 60;

/** WMO weather interpretation codes, grouped into short names. */
function describe(code: number) {
  if (code === 0) return 'Clear';
  if (code <= 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Fog';
  if (code >= 51 && code <= 57) return 'Drizzle';
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'Rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'Snow';
  if (code >= 95) return 'Thunderstorm';
  return null;
}

/** Returns null for incomplete answers and for observations too old to call current. */
export function parseWeather(data: OpenMeteoResponse, nowSeconds: number): Weather | null {
  const { time, temperature_2m: temperature, weather_code: code } = data.current ?? {};
  if (typeof time !== 'number' || typeof temperature !== 'number' || typeof code !== 'number') return null;
  if (nowSeconds - time > MAX_AGE_SECONDS) return null;
  const condition = describe(code);
  return condition ? { temperature: Math.round(temperature), condition } : null;
}
