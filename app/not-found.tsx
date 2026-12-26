import Link from 'next/link';
import { PageHead } from '@/components/Section';

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" lead="The address may be mistyped, or the page has moved." />
      <div className="wrap pt-8"><Link href="/" className="btn btn-primary">Go to the home page</Link></div>
    </>
  );
}
