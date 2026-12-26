import { experience, javaWork, practiceTasks, webLevels, workLog } from '@/lib/data';

const months = [['Feb', 'February', 0, 28], ['Mar', 'March', 0, 31], ['Apr', 'April', 3, 30]] as const; // 2026; offset from a Sunday start

function WorkCalendar() {
  return (
    <>
      <p className="text-sm text-muted">Filled dates hold submitted work. Select one to open it on GitHub.</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-3">
        {months.map(([key, name, offset, days]) => (
          <div key={key}>
            <p className="mb-2 font-display text-lg">{name} 2026</p>
            <ol className="grid grid-cols-7 gap-px font-outlier text-xs">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <li key={i} aria-hidden className="grid h-7 place-items-center text-muted">{d}</li>)}
              {Array.from({ length: offset }, (_, i) => <li key={`blank-${i}`} aria-hidden />)}
              {Array.from({ length: days }, (_, i) => {
                const work = workLog.find((w) => w.month === key && w.day === i + 1);
                return work ? (
                  <li key={i} className="aspect-square">
                    <a href={work.href} target="_blank" rel="noopener" title={work.name} aria-label={`${work.name}, ${i + 1} ${name}`}
                      className="grid size-full place-items-center bg-ink text-paper no-underline hover:bg-accent hover:text-accent-ink">{i + 1}</a>
                  </li>
                ) : <li key={i} aria-hidden className="grid aspect-square place-items-center text-muted">{i + 1}</li>;
              })}
            </ol>
          </div>
        ))}
      </div>
      <p className="mt-8 font-display text-lg">Nine practice tasks</p>
      <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
        {practiceTasks.map((t) => <li key={t.label}><a href={t.href} target="_blank" rel="noopener" className="link">{t.label}</a></li>)}
      </ul>
    </>
  );
}

function Work({ items }: { items: { title: string; text: string; href: string }[] }) {
  return (
    <ul className="border-t border-rule">
      {items.map((w) => (
        <li key={w.title} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
          <a href={w.href} target="_blank" rel="noopener" className="link justify-self-start self-start font-medium">{w.title}</a>
          <p className="text-muted">{w.text}</p>
        </li>
      ))}
    </ul>
  );
}

const detail: Record<string, React.ReactNode> = { SuprMentr: <WorkCalendar />, CodTech: <Work items={javaWork} />, Cognifyz: <Work items={webLevels} /> };

export function Experience() {
  return (
    <div className="rows">
      {experience.map((job) => (
        <article key={job.org} id={job.org.toLowerCase()} className="grid scroll-mt-20 gap-8 py-12 md:grid-cols-12 md:gap-10">
          <header className="self-start md:sticky md:top-24 md:col-span-4">
            <h2 className="text-[length:var(--text-display-s)]">{job.org}</h2>
            <p className="mt-3 font-medium">{job.role}</p>
            <p className="text-sm text-muted">{job.when}</p>
            <p className="mt-4 text-muted">{job.text}</p>
            <p className="mt-4 text-sm font-medium"><a href={job.repo} target="_blank" rel="noopener" className="link">Open the repository</a></p>
          </header>
          <div className="md:col-span-8">{detail[job.org]}</div>
        </article>
      ))}
    </div>
  );
}
