'use client';

import { useState } from 'react';
import { ProjectLinks, type ProjectLink } from '@/components/ui/project-links';

export interface SkillCell {
  name: string;
  summary: string;
  items: string[];
  links: ProjectLink[];
}

/** Eight fields around a centre cell that explains whichever field was touched last. */
export function SkillsMatrix({ core, groups }: { core: SkillCell; groups: SkillCell[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const shown = selected === null ? core : groups[selected];

  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-3">
      {/* The centre comes first in the source so that phones show it above the fields. */}
      <div className="col-span-2 flex min-h-[21rem] flex-col bg-peacock p-6 text-white sm:min-h-[17rem] lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:min-h-[22rem]">
        <div aria-live="polite" className="flex flex-1 flex-col">
          <h3 className="font-serif text-3xl leading-tight">{shown.name}</h3>
          <p className="mt-2 leading-relaxed">{shown.summary}</p>
          <ul className="my-5 flex flex-wrap gap-x-4 gap-y-1.5 font-serif text-xl">
            {shown.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-auto [&_a:hover]:text-white">
            <ProjectLinks links={shown.links} />
          </div>
        </div>
      </div>
      {groups.map((group, index) => (
        <button
          key={group.name}
          type="button"
          aria-pressed={index === selected}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setSelected(index)}
          onFocus={() => setSelected(index)}
          onClick={() => setSelected(index)}
          className="flex min-h-20 flex-col justify-between gap-6 bg-paper p-4 text-left -outline-offset-4 transition-colors hover:bg-tint aria-pressed:bg-tint lg:p-6"
        >
          <span className="text-balance font-serif text-xl leading-tight lg:text-3xl">{group.name}</span>
          <span className="hidden text-sm text-muted lg:block">{group.items.join(', ')}</span>
        </button>
      ))}
    </div>
  );
}
