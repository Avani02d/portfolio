import { Section } from '@/components/layout/section';
import { phases } from '@/data/process';

const WIDTH = 1000;
const HEIGHT = 120;
const STEP = WIDTH / phases.length;
/** Distance from the start of a column to its marker. */
const INSET = 8;

/** Height of the wave at x. Markers sit on alternating crests and troughs. */
function wave(x: number) {
  return HEIGHT / 2 - 48 * Math.cos(((x - INSET) / STEP) * Math.PI);
}

const points = Array.from({ length: 101 }, (_, i) => (i * WIDTH) / 100);
const horizontal = `M${points.map((x) => `${x} ${wave(x).toFixed(1)}`).join('L')}`;

/** One half turn of the wave, for a phase in the single-column layout. */
function vertical(index: number) {
  const side = index % 2 === 0 ? -1 : 1;
  return `M${Array.from({ length: 21 }, (_, i) => i / 20)
    .map((t) => `${(20 + side * 13 * Math.cos(t * Math.PI)).toFixed(1)} ${(t * 100).toFixed(0)}`)
    .join('L')}`;
}

function WaveLine({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={`absolute inset-x-0 top-0 hidden h-[120px] w-full lg:block ${className}`}
    >
      <path d={horizontal} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function EngineeringProcess() {
  return (
    <Section id="process">
      <div className="process relative">
        <WaveLine className="text-line" />
        <WaveLine className="process-progress text-peacock" />
        <ol className="grid lg:grid-cols-5">
          {phases.map((phase, index) => (
            <li key={phase.name} className="group relative pb-10 pl-16 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-40">
              {index < phases.length - 1 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 100"
                  preserveAspectRatio="none"
                  className="absolute left-0 top-3.5 h-full w-10 text-peacock lg:hidden"
                >
                  <path d={vertical(index)} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
              <span
                aria-hidden="true"
                style={{ '--top': `${wave(INSET + index * STEP).toFixed(1)}px` } as React.CSSProperties}
                className={`absolute top-3.5 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-peacock bg-paper transition-[scale,background-color] group-hover:scale-150 group-hover:bg-marigold lg:left-[0.5rem] lg:top-(--top) ${index % 2 === 0 ? 'left-[7px]' : 'left-[33px]'}`}
              />
              <h3 className="font-serif text-2xl">
                <span className="text-muted">{index + 1}.</span> {phase.name}
              </h3>
              <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">{phase.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
