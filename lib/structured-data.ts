import { education } from '@/data/education';
import { profile, site } from '@/data/profile';
import { repositoryUrl } from '@/lib/repository-url';
import type { Project } from '@/types';

const personId = `${site.url}/#person`;

export function personData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    url: site.url,
    image: `${site.url}/images/profile/avani-d-poojary.webp`,
    description: site.description,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
    affiliation: { '@type': 'CollegeOrUniversity', name: education.institution },
    knowsAbout: ['Software engineering', 'Full-stack development', 'Artificial intelligence', 'Machine learning'],
  };
}

export function projectData(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': project.repository ? 'SoftwareSourceCode' : 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    keywords: project.stack.join(', '),
    // Authorship is stated only for original work, not for the forked repository.
    ...(project.upstream ? {} : { creator: { '@type': 'Person', '@id': personId, name: profile.name, url: site.url } }),
    ...(project.repository ? { codeRepository: repositoryUrl(project.repository) } : {}),
  };
}
