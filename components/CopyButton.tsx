'use client';

import { useState } from 'react';

export function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState('Copy');
  async function copy() {
    try { await navigator.clipboard.writeText(text); setLabel('Copied'); } catch { setLabel('Copy failed'); }
    setTimeout(() => setLabel('Copy'), 2000);
  }
  return <button type="button" onClick={copy} className="ml-3 min-h-8 cursor-pointer border border-rule-2 px-3 text-xs hover:bg-ink hover:text-paper">{label}</button>;
}
