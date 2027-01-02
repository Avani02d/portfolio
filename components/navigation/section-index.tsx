'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { getSection, sections } from '@/data/sections';
import { useActiveSection } from '@/hooks/use-active-section';

/**
 * The section counter. It opens into the page index, which is also the menu on phones.
 * It sits in the status bar, which has its own space, so it never covers the page.
 */
export function SectionIndex() {
  return usePathname() === '/' ? <Index /> : null;
}

function Index() {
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
    <nav ref={container} aria-label="Sections" className="relative font-serif text-base">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="section-list"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 whitespace-nowrap rounded-md bg-ink px-3 py-1.5 text-white min-[1120px]:w-[16.5rem]"
      >
        <span aria-hidden="true" className="size-2 rounded-full bg-marigold" />
        <span className="sr-only">Sections, now at </span>
        <span className="max-[1119px]:w-8">{current.numeral}.</span>
        <span className="min-[1120px]:hidden">Menu</span>
        <span className="hidden min-[1120px]:inline">{current.title}</span>
      </button>
      <ol
        id="section-list"
        hidden={!open}
        className="absolute right-0 top-full mt-2 max-h-[calc(100dvh-4.5rem)] w-72 overflow-y-auto overscroll-contain rounded-md bg-ink py-3 text-white"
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
    </nav>
  );
}
