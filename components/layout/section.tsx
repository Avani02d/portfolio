import { getSection, type SectionId } from '@/data/sections';

interface SectionProps {
  id: SectionId;
  /** Replaces the section's own name as the large heading. */
  heading?: string;
  children: React.ReactNode;
}

export function Section({ id, heading, children }: SectionProps) {
  const { numeral, title } = getSection(id);
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="shell py-20 md:py-32">
      <div className="mb-12 grid gap-x-8 gap-y-2 md:mb-16 lg:grid-cols-[14rem_1fr]">
        <p className="font-serif text-xl text-muted lg:pt-3">
          {numeral}.{heading ? ` ${title}` : ''}
        </p>
        <h2 id={`${id}-heading`} className="text-balance font-serif text-heading">
          {heading ?? title}
        </h2>
      </div>
      {children}
    </section>
  );
}
