import Link from 'next/link';

export function Section({ title, link, id, children }: { title: string; link?: { href: string; label: string }; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="wrap section scroll-mt-4">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <h2>{title}</h2>
        {link && <Link href={link.href} className="link text-sm font-medium">{link.label}</Link>}
      </div>
      {children}
    </section>
  );
}

export function PageHead({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="wrap pt-14 md:pt-24">
      <h1>{title}</h1>
      <p className="lead mt-6 text-muted">{lead}</p>
    </section>
  );
}
