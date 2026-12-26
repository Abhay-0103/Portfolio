import type { Metadata } from 'next';
import { ProjectList } from '@/components/ProjectCard';
import { RepoExplorer } from '@/components/RepoExplorer';
import { PageHead, Section } from '@/components/Section';
import { projects } from '@/lib/data';
import { getRepos } from '@/lib/github';

export const metadata: Metadata = { title: 'Projects', description: 'AI tools, full-stack apps and APIs built by Abhay Singh.' };

export default async function Projects() {
  const { repos, live } = await getRepos();
  return (
    <>
      <PageHead title="Projects" lead="Open one for the details, or search every repository below." />
      <div className="wrap pt-12"><ProjectList projects={projects} /></div>
      <Section title="All repositories" id="repos"><RepoExplorer repos={repos} live={live} /></Section>
    </>
  );
}
