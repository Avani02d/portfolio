'use client';

import { useEffect, useState } from 'react';
import { sections, type SectionId } from '@/data/sections';

/** The section that crosses the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState<SectionId>(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id as SectionId);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
