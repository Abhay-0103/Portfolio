import type { Metadata } from 'next';
import Image from 'next/image';
import { Education } from '@/components/Education';
import { Section } from '@/components/Section';
import { SkillGrid } from '@/components/SkillGrid';
import { profile, socials } from '@/lib/data';

export const metadata: Metadata = { title: 'About', description: 'Background, education and skills of Abhay Singh.' };

const facts = [
  ['Degree', 'B.E. in Computer Science, VTU, 2022 to 2026'],
  ['Focus', 'MERN and PERN stacks, and AI engineering: agents, retrieval and voice'],
  ['Practice', '500+ problems solved on LeetCode and Codeforces'],
  ['Based in', profile.location],
];

export default function About() {
  return (
    <>
      <section className="wrap grid gap-10 pt-14 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-7">
          <h1 className="text-[length:var(--text-display-s)]">I like building things, and solving the puzzles inside them.</h1>
          <dl className="rows mt-10">
            {facts.map(([term, value]) => (
              <div key={term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-sm text-muted">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href={profile.resume} target="_blank" rel="noopener" className="btn btn-primary">View resume</a>
            {socials.slice(0, 3).map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener" className="link text-sm font-medium">{s.label}</a>)}
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="plate"><Image src="/images/mirror.webp" alt={`${profile.name} taking a mirror photo in a clothing store`} width={720} height={1280} priority sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5] w-full object-cover object-[50%_35%]" /></div>
        </div>
      </section>

      <Section title="Education"><Education /></Section>

      <Section title="Skills"><SkillGrid /></Section>
    </>
  );
}
