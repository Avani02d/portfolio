import { Section } from '@/components/layout/section';
import { experience } from '@/data/experience';

export function ExperienceSection() {
  return (
    <Section id="experience">
      <ol>
        {experience.map((job) => (
          <li key={job.organisation} className="grid gap-x-8 lg:grid-cols-[14rem_1fr]">
            <p className="pb-4 text-muted lg:pb-0 lg:pt-2">
              {job.period}
              <br />
              {job.location}
            </p>
            <div className="relative border-l border-dashed border-ink/50 pb-16 pl-7 md:pl-12">
              <span aria-hidden="true" className="absolute -left-[0.4rem] top-3.5 size-3 rounded-full bg-peacock" />
              <h3 className="font-serif text-3xl md:text-4xl">{job.role}</h3>
              <p className="mt-1 text-lg">{job.organisation}</p>
              <ul className="mt-6 max-w-[68ch] space-y-3 leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
