import { profile } from '@/data/profile';

export function repositoryUrl(name: string) {
  return `${profile.github}/${name}`;
}
