import { parseWeather } from '@/lib/weather';

const source =
  'https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current=temperature_2m,weather_code&timeformat=unixtime';

export async function GET() {
  try {
    const response = await fetch(source, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Open-Meteo answered ${response.status}`);

    const weather = parseWeather(await response.json(), Date.now() / 1000);
    if (!weather) throw new Error('No current observation');

    return Response.json(weather, {
      headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=600' },
    });
  } catch (error) {
    console.warn('Weather unavailable:', error instanceof Error ? error.message : error);
    return Response.json(
      { error: 'Weather is unavailable.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
