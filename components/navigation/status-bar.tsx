import Link from 'next/link';
import { profile } from '@/data/profile';
import { LocalClock } from './local-clock';
import { LocalWeather } from './local-weather';

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
];

export function StatusBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-dashed border-line bg-paper">
      <div className="shell flex h-14 items-center justify-between gap-6 text-sm">
        <Link href="/" className="whitespace-nowrap font-serif text-lg">
          {profile.name}
        </Link>
        <p className="flex gap-3 whitespace-nowrap text-muted">
          <span className="hidden sm:inline">{profile.city}</span>
          <LocalClock />
          <LocalWeather />
        </p>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="py-2 hover:text-peacock">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={profile.resume} download className="py-2 hover:text-peacock">
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
