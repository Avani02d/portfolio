import type { MetadataRoute } from 'next';
import { site } from '@/data/profile';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}`, priority: 0.7 })),
  ];
}
