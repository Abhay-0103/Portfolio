'use client';

import { useState } from 'react';
import type { Repo } from '@/lib/github';

const PAGE = 10;
const month = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const sorters = {
  pushed: (a: Repo, b: Repo) => b.pushed_at.localeCompare(a.pushed_at),
  stars: (a: Repo, b: Repo) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at),
  name: (a: Repo, b: Repo) => a.name.localeCompare(b.name),
};

export function RepoExplorer({ repos, live }: { repos: Repo[]; live: boolean }) {
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('');
  const [sort, setSort] = useState<keyof typeof sorters>('pushed');
  const [shown, setShown] = useState(PAGE);

  const languages = [...new Set(repos.flatMap((r) => r.language ?? []))].sort();
  const found = repos
    .filter((r) => (!language || r.language === language) && `${r.name} ${r.description ?? ''}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort(sorters[sort]);
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setShown(PAGE); };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <label className="grid gap-1.5 text-sm font-medium">Search
          <input type="search" name="q" value={query} onChange={(e) => reset(setQuery)(e.target.value)} placeholder="Name or description" className="field" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">Language
          <select name="language" value={language} onChange={(e) => reset(setLanguage)(e.target.value)} className="field">
            <option value="">All languages</option>
            {languages.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">Sort by
          <select name="sort" value={sort} onChange={(e) => reset(setSort)(e.target.value as keyof typeof sorters)} className="field">
            <option value="pushed">Recently updated</option>
            <option value="stars">Most stars</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>

      <p role="status" className="mt-4 text-sm text-muted">
        {found.length ? `${found.length} ${found.length === 1 ? 'repository' : 'repositories'}, forks excluded.` : 'No repositories match. Clear the search or choose another language.'}
        {!live && ' GitHub is unavailable right now, so this is a saved copy.'}
      </p>

      <ul className="rows mt-4">
        {found.slice(0, shown).map((r) => (
          <li key={r.name} className="relative grid gap-1 py-4 hover:bg-paper-2 md:grid-cols-[1fr_1.6fr_auto] md:gap-8">
            <h3 className="font-body text-base font-medium tracking-normal break-words"><a href={r.html_url} target="_blank" rel="noopener" className="after:absolute after:inset-0">{r.name}</a></h3>
            <p className="line-clamp-2 text-sm text-muted break-words">{r.description?.trim() || 'No description yet.'}</p>
            <div className="flex flex-wrap gap-4 font-outlier text-xs text-muted md:w-72 md:justify-end">
              {r.language && <span>{r.language}</span>}
              {r.stargazers_count > 0 && <span>{r.stargazers_count} {r.stargazers_count === 1 ? 'star' : 'stars'}</span>}
              <span>Updated {month.format(new Date(r.pushed_at))}</span>
              {/^https?:\/\//.test(r.homepage ?? '') && <a href={r.homepage!} target="_blank" rel="noopener" aria-label={`Live demo of ${r.name}`} className="relative text-accent underline">Live demo</a>}
            </div>
          </li>
        ))}
      </ul>

      {found.length > shown && <button type="button" onClick={() => setShown(shown + PAGE)} className="btn mt-6">Show more</button>}
    </>
  );
}
