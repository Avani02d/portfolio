'use client';

import { useEffect, useRef, useState } from 'react';
import { getSection, sections } from '@/data/sections';
import { useActiveSection } from '@/hooks/use-active-section';

/** The fixed section counter. It opens into the page index, which is also the menu on phones. */
export function SectionIndex() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const current = getSection(active);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <nav ref={container} aria-label="Sections" className="fixed bottom-4 left-4 z-30 font-serif text-lg">
      <ol
        id="section-list"
        hidden={!open}
        className="mb-2 max-h-[70vh] w-72 overflow-y-auto rounded-md bg-ink py-3 text-white"
      >
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={section.id === active ? 'location' : undefined}
              onClick={() => setOpen(false)}
              className="grid grid-cols-[2.5rem_1fr] px-4 py-1.5 -outline-offset-2 outline-white hover:bg-white/10 aria-[current]:text-marigold"
            >
              <span>{section.numeral}.</span>
              {section.title}
            </a>
          </li>
        ))}
      </ol>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="section-list"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-white"
      >
        <span aria-hidden="true" className="size-2 rounded-full bg-marigold" />
        <span className="sr-only">Sections, now at </span>
        {current.numeral}.<span className="sm:hidden">Menu</span>
        <span className="hidden sm:inline">{current.title}</span>
      </button>
    </nav>
  );
}
