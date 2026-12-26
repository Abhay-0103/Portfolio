import snapshot from './repos-snapshot.json';

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  homepage: string | null;
  html_url: string;
  pushed_at: string;
};

// Runs on the server and is cached for an hour, so visitors never hit GitHub's rate limit.
export async function getRepos(): Promise<{ repos: Repo[]; live: boolean }> {
  try {
    const all: (Repo & { fork: boolean })[] = [];
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(`https://api.github.com/users/Abhay-0103/repos?per_page=100&page=${page}`, {
        headers: { Accept: 'application/vnd.github+json' },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`GitHub ${res.status}`);
      const batch = await res.json();
      all.push(...batch);
      if (batch.length < 100) break;
    }
    const repos = all.filter((r) => !r.fork).map(({ name, description, language, stargazers_count, homepage, html_url, pushed_at }) =>
      ({ name, description, language, stargazers_count, homepage, html_url, pushed_at }));
    return { repos, live: true };
  } catch {
    return { repos: snapshot as Repo[], live: false };
  }
}
