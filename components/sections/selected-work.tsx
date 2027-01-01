import Link from 'next/link';
import { Section } from '@/components/layout/section';
import { DevicePreview } from '@/components/projects/device-preview';
import { ProjectActions } from '@/components/projects/project-actions';
import { ProjectStatus } from '@/components/projects/project-status';
import { PublicRepositories } from '@/components/projects/public-repositories';
import { projects } from '@/data/projects';

export function SelectedWork() {
  return (
    <Section id="work">
      <div className="space-y-24 md:space-y-36">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <article key={project.slug}>
              {project.screenshots && <DevicePreview title={project.title} screenshots={project.screenshots} />}
              <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-2">
                <div>
                  <h3 className="font-serif text-4xl md:text-5xl">{project.title}</h3>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-muted">
                    {project.category}
                    <ProjectStatus status={project.status} />
                  </p>
                </div>
                <div className="space-y-5">
                  <p className="max-w-[60ch] text-lg leading-relaxed">{project.summary}</p>
                  <p className="text-sm text-muted">{project.stack.join(', ')}</p>
                  <ProjectActions project={project} withCaseStudy />
                </div>
              </div>
            </article>
          ))}
      </div>

      <div className="mt-24 md:mt-36">
        <h3 className="mb-6 font-serif text-3xl">More projects</h3>
        <ul className="border-t border-dashed border-line">
          {projects
            .filter((project) => !project.featured)
            .map((project) => (
              <li
                key={project.slug}
                className="relative grid gap-x-8 gap-y-2 border-b border-dashed border-line py-6 transition-colors hover:bg-tint lg:grid-cols-[18rem_1fr_9rem] lg:items-baseline"
              >
                <div>
                  <Link
                    href={`/work/${project.slug}`}
                    className="font-serif text-2xl after:absolute after:inset-0 hover:text-peacock"
                  >
                    {project.title}
                  </Link>
                  <p className="text-sm text-muted">
                    {project.category}
                    {project.upstream && `, forked from ${project.upstream.author}`}
                  </p>
                </div>
                <p className="max-w-[62ch] leading-relaxed">{project.summary}</p>
                <p className="text-sm text-muted lg:text-right">
                  <ProjectStatus status={project.status} />
                </p>
              </li>
            ))}
        </ul>
      </div>

      <PublicRepositories />
    </Section>
  );
}
