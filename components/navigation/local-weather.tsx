'use client';

import { useEffect, useState } from 'react';
import type { Weather } from '@/lib/weather';

/** Shows nothing until a current observation arrives, and nothing if there is none. */
export function LocalWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/weather', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then(setWeather)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (!weather) return null;
  return (
    <span className="whitespace-nowrap max-[409px]:hidden">
      {weather.temperature}°C<span className="hidden min-[1200px]:inline">, {weather.condition.toLowerCase()}</span>
    </span>
  );
}
