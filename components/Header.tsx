'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { profile } from '@/lib/data';

const links = [['/about', 'About'], ['/experience', 'Experience'], ['/projects', 'Projects'], ['/contact', 'Contact']] as const;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  };

  const active = (href: string) => path === href || (href === '/projects' && path.startsWith('/projects/'));
  const item = 'min-h-11 content-center px-3 text-sm font-medium no-underline';

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="wrap flex items-center gap-1 py-2 sm:gap-2">
        <Link href="/" className="mr-auto whitespace-nowrap font-display text-lg italic no-underline sm:text-xl">{profile.name}</Link>
        <nav aria-label="Main" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-rule bg-paper px-4 py-2 md:static md:flex md:flex-row md:border-0 md:p-0`}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active(href) ? 'page' : undefined}
              className={`${item} hover:text-accent ${active(href) ? 'underline decoration-accent decoration-2 underline-offset-8' : ''}`}>
              {label}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={toggleTheme} aria-label="Switch color theme" className="grid size-11 cursor-pointer place-items-center">
          <span aria-hidden className="size-4 rounded-full border-[1.5px] border-current [background:linear-gradient(90deg,currentColor_50%,transparent_50%)]" />
        </button>
        <a href={profile.resume} target="_blank" rel="noopener" className="btn btn-primary !min-h-11 !px-3 text-sm sm:!px-6">Resume</a>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="btn !min-h-11 !px-3 text-sm md:!hidden">Menu</button>
      </div>
    </header>
  );
}
