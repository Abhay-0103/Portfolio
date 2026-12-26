import Image from 'next/image';
import Link from 'next/link';
import { ProjectList } from '@/components/ProjectCard';
import { Section } from '@/components/Section';
import { SkillGrid } from '@/components/SkillGrid';
import { Timeline } from '@/components/Timeline';
import { profile, projects } from '@/lib/data';

export default function Home() {
  return (
    <>
      <section className="wrap pt-6 md:pt-10">
        <h1 className="relative max-w-none whitespace-nowrap text-[clamp(3rem,13.4vw,11rem)] leading-[1]">
          <span aria-hidden className="absolute inset-x-0 top-[0.14em] border-t border-guide" />
          <span aria-hidden className="absolute inset-x-0 top-[0.875em] border-t border-guide" />
          {profile.name}
        </h1>
        <div className="mt-8 grid gap-8 border-t border-rule pt-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <p className="font-display text-[length:var(--text-display-s)] leading-[1.08]">Full-stack developer building intelligent web apps.</p>
            <p className="lead mt-5 text-muted">React, Next.js, Node.js, TypeScript and Python, with agents, retrieval and voice where they help.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="btn btn-primary">See my work</Link>
              <Link href="/contact" className="btn">Contact me</Link>
            </div>
          </div>
          <figure className="md:col-span-4">
            <div className="plate relative aspect-square md:aspect-[5/4]">
              <Image src="/images/headshot.webp" alt={profile.name} fill priority sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-[50%_30%]" />
            </div>
            <figcaption className="mt-2 text-sm text-muted">{profile.location}</figcaption>
          </figure>
        </div>
      </section>

      <Section title="Selected work" link={{ href: '/projects', label: 'All projects and repositories' }}>
        <ProjectList projects={projects.filter((p) => p.image).slice(0, 3)} />
      </Section>
      <Section title="Experience" link={{ href: '/experience', label: 'See the work from each internship' }}><Timeline /></Section>
      <Section title="Skills"><SkillGrid /></Section>
    </>
  );
}
