import { loadDossier, type Dossier } from '@/server/dossier';
import { fieldNotes } from '@/data/field-notes';
import { caseSources } from '@/data/zerodha-research';

export function validCompanySlugs(value: string[]) {
  const slugs = [...new Set(value.filter(Boolean))];
  return slugs.length >= 2 && slugs.length <= 5 && slugs.every(s => /^[a-z0-9-]{1,80}$/.test(s)) ? slugs : null;
}

export async function selectedDossiers(slugs: string[]) {
  const rows = await Promise.all(slugs.map(loadDossier));
  return rows.every((c): c is Dossier => c !== null) ? rows : null;
}

export function comparisonUrl(slugs: string[]) {
  return `/compare?${new URLSearchParams(slugs.map(slug => ['slug', slug]))}`;
}

export const comparisonRows: [string, (c: Dossier) => string][] = [
  ['Overview', c => c.shortDescription ?? c.description ?? 'Not recorded'],
  ['Business model', c => c.businessModel.replaceAll('_',' ').toLowerCase()],
  ['Ownership', c => c.ownershipType.toLowerCase()],
  ['Founded', c => c.foundedAt?.getUTCFullYear().toString() ?? 'Not recorded'],
  ['Headquarters', c => c.headquarters ?? 'Not recorded'],
  ['Market', c => c.niches.map(n => n.niche.name).join(', ') || 'Not classified'],
  ['Products', c => c.products.map(p => p.name).join(', ') || 'Not recorded'],
  ['Research status', c => c.researchStatus.toLowerCase()],
];

export function comparisonReference(c: Dossier) {
  const note = Object.hasOwn(fieldNotes,c.slug) ? fieldNotes[c.slug] : undefined;
  if (note) return { name: note.source, url: note.url };
  if (c.slug === 'zerodha') return caseSources.philosophy;
  return null;
}
