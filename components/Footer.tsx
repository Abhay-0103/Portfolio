import Link from 'next/link';
import { profile, socials } from '@/lib/data';

export function Footer() {
  return (
    <footer className="mt-[var(--section-gap)] bg-ink text-paper">
      <div className="wrap py-16 md:py-24">
        <h2 className="text-[length:var(--text-display)]">Let’s work together.</h2>
        <p className="mt-6">
          <a href={`mailto:${profile.email}`} className="font-display text-[clamp(1.4rem,4vw,2.75rem)] break-all underline decoration-1 underline-offset-8 hover:decoration-2">{profile.email}</a>
        </p>
        <p className="mt-6"><Link href="/contact" className="underline underline-offset-4">Or send a message from the contact page</Link></p>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/25 pt-6 text-sm">
          <p>© 2026 {profile.name}, {profile.location}</p>
          <ul className="flex flex-wrap gap-6">
            {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener" className="no-underline hover:underline">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
