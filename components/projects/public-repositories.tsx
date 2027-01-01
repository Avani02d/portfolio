import { profile } from '@/data/profile';
import { getPublicRepositories } from '@/lib/github';

const formatDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'Asia/Kolkata' });

export async function PublicRepositories() {
  const { repositories, snapshotDate } = await getPublicRepositories();
  if (repositories.length === 0) return null;

  return (
    <div className="mt-24">
      <h3 className="mb-6 font-serif text-3xl">Recently on GitHub</h3>
      <ul className="border-t border-dashed border-line">
        {repositories.map((repo) => (
          <li
            key={repo.name}
            className="grid gap-x-8 gap-y-1 border-b border-dashed border-line py-3.5 sm:grid-cols-[1fr_10rem_13rem]"
          >
            <a href={repo.url} className="dashed-link justify-self-start break-words [overflow-wrap:anywhere]">
              {repo.name}
            </a>
            <span className="text-muted">{repo.language}</span>
            <span className="text-muted sm:text-right">
              Updated <time dateTime={repo.pushedAt}>{formatDate.format(new Date(repo.pushedAt))}</time>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">
        {snapshotDate && `GitHub could not be reached. This list is from ${formatDate.format(new Date(snapshotDate))}. `}
        <a href={profile.github} className="dashed-link">
          See the GitHub profile
        </a>
      </p>
    </div>
  );
}
