// Transit line colours. Each project/post category rides one line, picked
// deterministically from its name so the same category always gets the same colour.

export type Line = { bg: string; fg: string };

const LINES: Line[] = [
  { bg: 'var(--line-red)', fg: '#ffffff' },
  { bg: 'var(--line-blue)', fg: '#ffffff' },
  { bg: 'var(--line-green)', fg: '#ffffff' },
  { bg: 'var(--line-yellow)', fg: '#111418' },
  { bg: 'var(--line-purple)', fg: '#ffffff' }
];

export function lineFor(name: string | null | undefined): Line {
  const key = (name ?? '').trim().toLowerCase();
  if (!key) return LINES[0];
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return LINES[hash % LINES.length];
}

export function lineAt(index: number): Line {
  return LINES[((index % LINES.length) + LINES.length) % LINES.length];
}

/** Short line code shown inside a badge, e.g. "Fullstack" -> "FS", "Dashboard" -> "DA". */
export function lineCode(name: string | null | undefined): string {
  const legal = /^(pt|cv|tbk|inc|ltd|llc|co|corp|gmbh)$/i;
  const all = (name ?? '').trim().split(/[\s\-_/+.,]+/).filter(Boolean);
  const words = all.filter((w) => !legal.test(w)).length ? all.filter((w) => !legal.test(w)) : all;
  if (!words.length) return '—';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

const dateFmt = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

export function formatDate(value: string | null | undefined): string {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : dateFmt.format(d);
}

export function hasUrl(value: string | null | undefined): value is string {
  return !!value && value !== 'null' && value.length > 5;
}
