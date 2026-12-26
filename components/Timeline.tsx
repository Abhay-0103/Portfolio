import Link from 'next/link';
import { experience } from '@/lib/data';

export function Timeline() {
  return (
    <ol className="rows">
      {experience.map((job) => (
        <li key={job.org} className="grid gap-2 py-8 md:grid-cols-12 md:gap-10">
          <p className="text-sm text-muted md:col-span-3 md:pt-2">{job.when}</p>
          <div className="md:col-span-4">
            <h3><Link href={`/experience#${job.org.toLowerCase()}`} className="no-underline hover:text-accent">{job.org}</Link></h3>
            <p className="mt-1 text-sm">{job.role}</p>
          </div>
          <p className="text-muted md:col-span-5">{job.text}</p>
        </li>
      ))}
    </ol>
  );
}
