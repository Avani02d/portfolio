import Link from 'next/link';

export interface ProjectLink {
  href: string;
  title: string;
}

export function ProjectLinks({ links }: { links: ProjectLink[] }) {
  if (links.length === 0) return null;
  return (
    <p className="text-sm">
      Used in{' '}
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 && (index === links.length - 1 ? ' and ' : ', ')}
          <Link href={link.href} className="dashed-link">
            {link.title}
          </Link>
        </span>
      ))}
    </p>
  );
}
