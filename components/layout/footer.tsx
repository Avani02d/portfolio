import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-dashed border-line">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 pb-24 pt-8 text-sm text-muted">
        <p>
          {profile.name}, {profile.location}
        </p>
        <p>
          Weather data by{' '}
          <a href="https://open-meteo.com/" className="dashed-link">
            Open-Meteo
          </a>
        </p>
      </div>
    </footer>
  );
}
