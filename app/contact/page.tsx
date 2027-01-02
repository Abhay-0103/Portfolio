import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { CopyButton } from '@/components/CopyButton';
import { PageHead } from '@/components/Section';
import { profile } from '@/lib/data';

export const metadata: Metadata = { title: 'Contact', description: 'Email Abhay Singh or send a message about projects and roles.' };

export default function Contact() {
  const links = [['LinkedIn', profile.linkedin, 'abhay-singh-16a492329'], ['GitHub', profile.github, 'Abhay-0103'], ['GitLab', profile.gitlab, 'Abhay-0103']];
  return (
    <>
      <PageHead title="Get in touch" lead="Write to me about a project, a role or anything technical." />
      <div className="wrap grid items-start gap-10 pt-12 md:grid-cols-[1fr_1.2fr]">
        <dl className="rows [&>div]:py-5">
          <div><dt className="text-sm text-muted">Email</dt><dd className="mt-1 font-medium break-all"><a href={`mailto:${profile.email}`} className="link">{profile.email}</a><CopyButton text={profile.email} /></dd></div>
          {links.map(([label, href, text]) => (
            <div key={label}><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 font-medium"><a href={href} target="_blank" rel="noopener" className="link">{text}</a></dd></div>
          ))}
          <div><dt className="text-sm text-muted">Location</dt><dd className="mt-1 font-medium">{profile.location}</dd></div>
        </dl>
        <ContactForm />
      </div>
    </>
  );
}
