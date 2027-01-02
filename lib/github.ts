import 'server-only';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { repositorySnapshot, snapshotDate } from '@/data/github-snapshot';
import type { PublicRepository } from '@/types';

interface GitHubRepository {
  name: string;
  html_url: string;
  private: boolean;
  visibility: string;
  fork: boolean;
  archived: boolean;
  language: string | null;
  pushed_at: string;
}

interface RepositoryResult {
  repositories: PublicRepository[];
  /** Set when the list is the stored copy rather than a live answer. */
  snapshotDate?: string;
}

const curated = new Set(projects.flatMap((project) => project.repository ?? []));

/**
 * Public repositories that are also on the curated project list, newest first.
 * The request carries no token, so GitHub itself cannot return private work;
 * visibility is still checked explicitly.
 */
export async function getPublicRepositories(): Promise<RepositoryResult> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?type=owner&sort=pushed&per_page=100`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

    const repositories = ((await response.json()) as GitHubRepository[])
      .filter((repo) => !repo.private && repo.visibility === 'public' && !repo.fork && !repo.archived)
      .filter((repo) => curated.has(repo.name))
      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
      .map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        language: repo.language,
        pushedAt: repo.pushed_at,
      }));
    return { repositories };
  } catch (error) {
    console.warn('Using the stored repository list:', error instanceof Error ? error.message : error);
    return { repositories: repositorySnapshot, snapshotDate };
  }
}
