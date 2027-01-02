'use client';

import Image from 'next/image';
import { useId, useRef, useState } from 'react';
import type { DeviceView, Screenshot } from '@/types';

const views: { id: DeviceView; label: string; sizes: string }[] = [
  { id: 'desktop', label: 'Desktop', sizes: '(min-width: 1344px) 1040px, 84vw' },
  { id: 'tablet', label: 'Tablet', sizes: '(min-width: 768px) 440px, 50vw' },
  { id: 'mobile', label: 'Phone', sizes: '(min-width: 768px) 300px, 40vw' },
];

interface DevicePreviewProps {
  title: string;
  screenshots: Record<DeviceView, Screenshot>;
}

export function DevicePreview({ title, screenshots }: DevicePreviewProps) {
  const [active, setActive] = useState<DeviceView>('desktop');
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const target = {
      ArrowRight: (index + 1) % views.length,
      ArrowLeft: (index + views.length - 1) % views.length,
      Home: 0,
      End: views.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(views[target].id);
    tabs.current[target]?.focus();
  }

  return (
    <div>
      <div className="relative aspect-[5/4] overflow-hidden rounded-md bg-tint sm:aspect-[16/10]">
        {views.map((view) => (
          <div
            key={view.id}
            role="tabpanel"
            id={`${id}-${view.id}`}
            aria-labelledby={`${id}-${view.id}-tab`}
            hidden={view.id !== active}
            className="absolute inset-0"
          >
            <div className={`device device-${view.id}`}>
              <Image
                src={screenshots[view.id].src}
                alt={screenshots[view.id].alt}
                sizes={view.sizes}
                className="size-full object-cover object-top"
              />
            </div>
          </div>
        ))}
      </div>
      <div role="tablist" aria-label={`${title} on different screens`} className="mt-3 flex gap-6 text-sm">
        {views.map((view, index) => (
          <button
            key={view.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-${view.id}-tab`}
            aria-controls={`${id}-${view.id}`}
            aria-selected={view.id === active}
            tabIndex={view.id === active ? 0 : -1}
            onClick={() => setActive(view.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className="border-b border-dashed border-transparent py-2 text-muted hover:text-ink aria-selected:border-ink aria-selected:text-ink"
          >
            {view.label}
          </button>
        ))}
      </div>
    </div>
  );
}
