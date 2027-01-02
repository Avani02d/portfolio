import type { ProjectStatus as Status } from '@/types';

export function ProjectStatus({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${status === 'In progress' ? 'bg-marigold' : 'bg-peacock'}`}
      />
      {status}
    </span>
  );
}
