import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectMedia } from '@/components/ProjectCard';
import { PageHead } from '@/components/Section';
import { projects } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHead title={project.title} lead={project.summary} />
      <div className="wrap pt-8">
        <div className="flex flex-wrap gap-3">
          {project.live && <a href={project.live} target="_blank" rel="noopener" className="btn btn-primary">Open live demo</a>}
          <a href={project.repo} target="_blank" rel="noopener" className="btn">View source code</a>
        </div>
        <div className="plate mt-10"><ProjectMedia project={project} priority /></div>

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-[length:var(--text-2xl)]">Overview</h2>
            <p className="lead mt-4">{project.overview}</p>
            <p className="mt-6 text-sm text-muted">Built with {project.stack.join(', ')}.</p>
          </div>
          <div className="md:col-span-5">
            <h2 className="text-[length:var(--text-2xl)]">What it does</h2>
            <ul className="rows mt-4">{project.features.map((f) => <li key={f} className="py-3">{f}</li>)}</ul>
          </div>
        </div>

        <nav aria-label="More projects" className="mt-16 flex flex-wrap justify-between gap-4 border-t border-rule pt-8 font-medium">
          <Link href="/projects" className="link">All projects</Link>
          <Link href={`/projects/${next.slug}`} className="link">Next: {next.title}</Link>
        </nav>
      </div>
    </>
  );
}
