import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DevicePreview } from '@/components/projects/device-preview';
import { ProjectActions } from '@/components/projects/project-actions';
import { ProjectStatus } from '@/components/projects/project-status';
import { JsonLd } from '@/components/ui/json-ld';
import { getProject, projects } from '@/data/projects';
import { projectData } from '@/lib/structured-data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const path = `/work/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    // Replacing the parent's Open Graph data also drops its image, so it is named again here.
    openGraph: {
      type: 'article',
      title: project.title,
      description: project.summary,
      url: path,
      images: [{ url: '/opengraph-image.png', width: 1200, height: 630 }],
    },
  };
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-5 border-t border-dashed border-line py-12 lg:grid-cols-[14rem_1fr]">
      <h2 className="font-serif text-2xl">{title}</h2>
      <div className="max-w-[68ch] text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="shell pb-20 pt-10 md:pt-16">
      <JsonLd data={projectData(project)} />
      <Link href="/#work" className="dashed-link text-sm text-muted">
        All work
      </Link>
      <header className="mb-12 mt-8 md:mb-16">
        <h1 className="text-balance font-serif text-display">{project.title}</h1>
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-lg text-muted">
          {project.category}
          <ProjectStatus status={project.status} />
        </p>
        <p className="mb-7 mt-8 max-w-[44ch] text-pretty font-serif text-2xl leading-snug md:text-3xl md:leading-snug">
          {project.summary}
        </p>
        <ProjectActions project={project} />
      </header>

      {project.screenshots && (
        <div className="mb-16">
          <DevicePreview title={project.title} screenshots={project.screenshots} />
        </div>
      )}

      <Part title="Problem">{project.problem}</Part>
      <Part title="Solution">
        {project.solution}
        {project.note && <p className="mt-5 text-base text-muted">{project.note}</p>}
      </Part>
      {project.upstream && (
        <Part title="Credits and contribution">
          <p>
            The public codebase is {project.upstream.author}’s repository,{' '}
            <a href={`https://github.com/${project.upstream.repository}`} className="dashed-link">
              {project.upstream.repository}
            </a>
            . The code linked above is my fork of it.
          </p>
          {project.contribution && <p className="mt-4">{project.contribution}</p>}
        </Part>
      )}
      {project.figure && (
        <figure className="mb-12 rounded-md bg-tint p-4 md:p-10">
          <Image
            src={project.figure.src}
            alt={project.figure.alt}
            sizes="(min-width: 900px) 800px, 92vw"
            className="mx-auto max-w-full md:max-w-[50rem]"
          />
          <figcaption className="mt-4 text-center text-sm text-muted">{project.figure.caption}</figcaption>
        </figure>
      )}
      <Part title="Features">
        <ul className="list-disc space-y-2 pl-5 marker:text-peacock">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Part>
      <Part title="Architecture">
        <ol className="border-l border-dashed border-ink/50">
          {project.architecture.map((step) => (
            <li key={step.name} className="relative pb-6 pl-7 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[0.34rem] top-2.5 size-2.5 rounded-full bg-peacock" />
              <h3 className="font-medium">{step.name}</h3>
              <p className="text-base text-muted">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Part>
      <Part title="Engineering challenges">
        <dl className="space-y-8">
          {project.challenges.map((challenge) => (
            <div key={challenge.title}>
              <dt className="font-serif text-2xl">{challenge.title}</dt>
              <dd className="mt-1.5 text-muted">{challenge.detail}</dd>
            </div>
          ))}
        </dl>
      </Part>
      <Part title="Technology">{project.stack.join(', ')}</Part>

      <nav aria-label="Next project" className="border-t border-dashed border-line pt-12">
        <p className="text-muted">Next project</p>
        <Link href={`/work/${next.slug}`} className="font-serif text-heading hover:text-peacock">
          {next.title}
        </Link>
      </nav>
    </article>
  );
}
