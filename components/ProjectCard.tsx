import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/data';

export function ProjectMedia({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <div className="relative aspect-[16/10] bg-paper-2">
      {project.image ? (
        <Image src={project.image} alt={`${project.title} screenshot`} fill priority={priority} sizes="(min-width: 768px) 66vw, 100vw" className="object-cover object-left-top" />
      ) : (
        <ol aria-label={`${project.title} pipeline`} className="grid h-full content-center justify-items-center gap-[2%] p-3 font-outlier text-xs md:text-sm">
          {project.flow?.map((step, i) => <li key={step} className="w-3/5 border border-rule-2 bg-paper py-1 text-center md:py-2">{i + 1}. {step}</li>)}
        </ol>
      )}
    </div>
  );
}

// One project per row: a large screenshot beside its story, sides alternating.
export function ProjectRow({ project, flip = false, priority = false }: { project: Project; flip?: boolean; priority?: boolean }) {
  return (
    <article className="grid gap-6 py-10 md:grid-cols-12 md:items-start md:gap-10 md:py-14">
      <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden className={`plate block md:col-span-8 ${flip ? 'md:order-2' : ''}`}>
        <ProjectMedia project={project} priority={priority} />
      </Link>
      <div className="md:col-span-4">
        <h3 className="text-[length:var(--text-2xl)]"><Link href={`/projects/${project.slug}`} className="no-underline hover:text-accent">{project.title}</Link></h3>
        <p className="mt-1 text-sm text-muted">{project.category}</p>
        <p className="mt-4">{project.summary}</p>
        <p className="mt-4 text-sm text-muted">{project.stack.join(', ')}</p>
        <div className="mt-6 flex flex-wrap gap-6 text-sm font-medium">
          <Link href={`/projects/${project.slug}`} className="link">Read about it</Link>
          {project.live && <a href={project.live} target="_blank" rel="noopener" className="link">Live demo</a>}
          <a href={project.repo} target="_blank" rel="noopener" className="link">Source code</a>
        </div>
      </div>
    </article>
  );
}

export function ProjectList({ projects }: { projects: Project[] }) {
  return <div className="rows">{projects.map((p, i) => <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} priority={i === 0} />)}</div>;
}
