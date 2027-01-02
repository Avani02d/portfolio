import Link from 'next/link';
import { repositoryUrl } from '@/lib/repository-url';
import type { Project } from '@/types';

export function ProjectActions({ project, withCaseStudy }: { project: Project; withCaseStudy?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3">
      {withCaseStudy && (
        <li>
          <Link href={`/work/${project.slug}`} className="dashed-link font-medium text-peacock">
            Read the case study<span className="sr-only"> for {project.title}</span>
          </Link>
        </li>
      )}
      {project.demo && (
        <li>
          <a href={project.demo} className="dashed-link">
            Open live site<span className="sr-only"> of {project.title}</span>
          </a>
        </li>
      )}
      {project.repository && (
        <li>
          <a href={repositoryUrl(project.repository)} className="dashed-link">
            View code<span className="sr-only"> of {project.title}</span>
          </a>
        </li>
      )}
    </ul>
  );
}
