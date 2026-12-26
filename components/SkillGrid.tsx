import { skills } from '@/lib/data';

export function SkillGrid() {
  return (
    <dl className="rows">
      {skills.map(({ group, items }) => (
        <div key={group} className="grid gap-2 py-5 md:grid-cols-12 md:gap-10">
          <dt className="font-display text-lg md:col-span-4">{group}</dt>
          <dd className="md:col-span-8">{items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}
