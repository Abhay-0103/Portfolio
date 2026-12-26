'use client';

import { useState } from 'react';
import { profile } from '@/lib/data';

export function ContactForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus('Sending your message.');
    try {
      const res = await fetch(profile.formspree, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('Message sent. I will reply by email.');
    } catch {
      setStatus(`The message was not sent. Try again, or email ${profile.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <form action={profile.formspree} method="POST" onSubmit={send} className="grid gap-5">
      <label className="grid gap-1.5 text-sm font-medium">Name<input name="name" autoComplete="name" required className="field" /></label>
      <label className="grid gap-1.5 text-sm font-medium">Email<input type="email" name="email" autoComplete="email" required className="field" /></label>
      <label className="grid gap-1.5 text-sm font-medium">Subject (optional)<input name="subject" className="field" /></label>
      <label className="grid gap-1.5 text-sm font-medium">Message<textarea name="message" rows={6} required className="field" /></label>
      <button type="submit" disabled={sending} className="btn btn-primary justify-self-start">Send message</button>
      <p role="status" className="min-h-6 text-sm text-muted">{status}</p>
    </form>
  );
}
