import type { Metadata } from 'next';
import { Experience } from '@/components/Experience';
import { PageHead } from '@/components/Section';

export const metadata: Metadata = { title: 'Experience', description: 'Internships of Abhay Singh and the work submitted in each.' };

export default function ExperiencePage() {
  return (
    <>
      <PageHead title="Experience" lead="Three internships, with the work from each one open to read." />
      <div className="wrap pt-12"><Experience /></div>
    </>
  );
}
