import Image from 'next/image';
import Link from 'next/link';
import { education, experience } from '@/lib/data';

export function Education() {
  const [degree, ...schools] = education;
  return (
    <div className="rows">
      <article className="py-10">
        <div className="grid gap-8 md:grid-cols-[1fr_280px] md:items-center md:gap-10">
          <div>
            <p className="text-sm text-muted">{degree.when}</p>
            <h3 className="mt-3 max-w-none text-[length:var(--text-display-s)]">{degree.title}</h3>
            <p className="lead mt-3 text-muted">{degree.place}</p>
          </div>
          {/* The source photo is 280px wide, so it is never drawn larger. */}
          <div className="plate max-w-[280px]">
            <Image src={degree.logo} alt={`${degree.place.split(',')[0]} campus`} width={280} height={180} className="w-full" />
          </div>
        </div>

        <dl className="mt-8 grid border-t border-rule sm:grid-cols-[1fr_1fr_2fr]">
          <div className="py-5 sm:pr-6">
            <dt className="text-sm text-muted">CGPA</dt>
            <dd className="mt-2 font-display text-[length:var(--text-display-s)] leading-none">{degree.score.replace('CGPA ', '')}</dd>
          </div>
          <div className="border-t border-rule py-5 sm:border-l sm:border-t-0 sm:px-6">
            <dt className="text-sm text-muted">Graduated</dt>
            <dd className="mt-2 font-display text-[length:var(--text-display-s)] leading-none">{degree.when.slice(-4)}</dd>
          </div>
          <div className="border-t border-rule py-5 sm:border-l sm:border-t-0 sm:pl-6">
            <dt className="text-sm text-muted">Internships during the degree</dt>
            <dd className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-lg">
              {experience.map((job) => <Link key={job.org} href={`/experience#${job.org.toLowerCase()}`} className="link">{job.org}</Link>)}
            </dd>
          </div>
        </dl>
      </article>

      <div className="grid md:grid-cols-2">
        {schools.map((e) => (
          <article key={e.title} className="flex flex-col border-rule py-10 max-md:[&+article]:border-t md:odd:pr-10 md:even:border-l md:even:pl-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm text-muted">{e.when}</p>
                <h3 className="mt-3 text-[length:var(--text-2xl)]">{e.title}</h3>
                <p className="lead mt-2 text-muted">{e.place}</p>
              </div>
              <Image src={e.logo} alt={`${e.place} crest`} width={96} height={96} className="size-24 shrink-0 border border-rule bg-white object-contain p-2" />
            </div>
            <div className="mt-auto pt-6">
            <dl className="grid grid-cols-2 border-t border-rule pt-5">
              {[['Score', e.score], ['Completed', e.when.slice(-4)]].map(([term, value]) => (
                <div key={term} className="border-rule even:border-l even:pl-6">
                  <dt className="text-sm text-muted">{term}</dt>
                  <dd className="mt-2 font-display text-[length:var(--text-3xl)] leading-none">{value}</dd>
                </div>
              ))}
            </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
