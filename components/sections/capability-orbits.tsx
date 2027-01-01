'use client';

import { useState, type CSSProperties } from 'react';
import { ProjectLinks, type ProjectLink } from '@/components/ui/project-links';

export interface OrbitView {
  name: string;
  capabilities: { name: string; detail: string; links: ProjectLink[] }[];
}

/** Radius as a share of the diagram, time for one turn, and the angle of the first label. */
const geometry = [
  { radius: '20.5cqw', duration: '90s', offset: 45 },
  { radius: '33cqw', duration: '140s', offset: 0 },
  { radius: '45cqw', duration: '200s', offset: 30 },
];

export function CapabilityOrbits({ orbits }: { orbits: OrbitView[] }) {
  const [selected, setSelected] = useState({ orbit: 0, item: 0 });
  const [paused, setPaused] = useState(false);
  const orbit = orbits[selected.orbit];
  const shown = orbit.capabilities[selected.item];

  const isSelected = (o: number, i: number) => o === selected.orbit && i === selected.item;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,46rem)_1fr] lg:items-center lg:gap-20">
      <div>
        <div className="orbit mx-auto w-full max-w-[46rem]" data-paused={paused}>
          <div className="absolute left-1/2 top-1/2 flex size-[20cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-peacock text-center font-serif text-[clamp(0.7rem,3cqw,1.35rem)] leading-tight text-white">
            Software Engineering
          </div>
          {orbits.map((ring, o) => {
            const { radius, duration, offset } = geometry[o];
            return (
              <div key={ring.name} style={{ '--radius': radius, '--duration': duration } as CSSProperties}>
                <div className="orbit-ring" />
                <ul aria-label={ring.name} className={`orbit-layer hidden md:block ${o === 1 ? 'orbit-reverse' : ''}`}>
                  {ring.capabilities.map((capability, i) => (
                    <li
                      key={capability.name}
                      className="orbit-node"
                      style={{ '--angle': `${offset + (360 / ring.capabilities.length) * i}deg` } as CSSProperties}
                    >
                      <div className="orbit-level">
                        <button
                          type="button"
                          aria-pressed={isSelected(o, i)}
                          onPointerEnter={() => setSelected({ orbit: o, item: i })}
                          onFocus={() => setSelected({ orbit: o, item: i })}
                          onClick={() => setSelected({ orbit: o, item: i })}
                          className="w-max max-w-[7.25rem] rounded-md bg-paper px-2 py-1 text-center text-sm leading-tight transition-colors hover:bg-ink hover:text-white aria-pressed:bg-ink aria-pressed:text-white"
                        >
                          {capability.name}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                {/* Small screens get markers here and the same capabilities as a list below. */}
                <div aria-hidden="true" className="orbit-layer md:hidden">
                  {ring.capabilities.map((capability, i) => (
                    <span
                      key={capability.name}
                      className={`orbit-node rounded-full ${isSelected(o, i) ? 'size-4 bg-marigold' : 'size-2.5 bg-ink'}`}
                      style={{ '--angle': `${offset + (360 / ring.capabilities.length) * i}deg` } as CSSProperties}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="dashed-link mt-4 py-1 text-sm text-muted motion-reduce:hidden"
        >
          {paused ? 'Resume rotation' : 'Pause rotation'}
        </button>
      </div>

      <div>
        <div aria-live="polite" className="min-h-60">
          <h3 className="font-serif text-4xl leading-tight">{shown.name}</h3>
          <p className="mt-1 text-muted">{orbit.name}</p>
          <p className="mb-5 mt-5 max-w-[40ch] text-lg leading-relaxed">{shown.detail}</p>
          <ProjectLinks links={shown.links} />
        </div>
        <div className="space-y-6 md:hidden">
          {orbits.map((ring, o) => (
            <div key={ring.name}>
              <h4 className="mb-2 text-sm text-muted">{ring.name}</h4>
              <ul className="flex flex-wrap gap-2">
                {ring.capabilities.map((capability, i) => (
                  <li key={capability.name}>
                    <button
                      type="button"
                      aria-pressed={isSelected(o, i)}
                      onClick={() => setSelected({ orbit: o, item: i })}
                      className="rounded-md border border-line px-3 py-2 text-sm aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
                    >
                      {capability.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
