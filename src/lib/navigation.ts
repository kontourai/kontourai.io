import { applications, disciplines, engine, operatingView } from './products';
import type { ProductMarkSlug } from '../components/ProductMark.astro';

type Entry = { key: string; href: string; label: string; mark?: ProductMarkSlug; hint?: string };
type Group = { title: string; links: Entry[] };
type Menu = { key: string; label: string; groups: Group[] };

const hints = {
  station: 'Open-source workspace for coding agents',
  fieldwork: 'Review extracted values beside sources',
  'flow-agents': 'Compare completion claims with recorded logs',
  console: 'Review supplied checks across projects',
  veritas: 'Check changes against repo standards',
  surface: 'Validate claims, freshness, and gaps',
  survey: 'Record human decisions with provenance',
  flow: 'Gate workflow steps on evidence',
};

function product({ key, label, href }: Entry & { key: keyof typeof hints & ProductMarkSlug }): Entry {
  return { key, label, href, mark: key, hint: hints[key] };
}

export const catalog: Menu[] = [
  { key: 'products', label: 'Products', groups: [
    { title: 'Applications', links: applications.map(product) },
    { title: 'Across projects', links: [product(operatingView)] },
  ] },
  { key: 'developers', label: 'Developers', groups: [
    { title: 'Developer tools', links: [
      { key: 'developers', href: '/developers/', label: 'Overview' },
      product(engine),
      ...disciplines.map(product),
    ] },
    { title: 'Workflow examples', links: [
      { key: 'workflows', href: '/flow-agents/#kits', label: 'Explore Flow Agents kits' },
    ] },
    { title: 'Open format', links: [
      { key: 'hachure', href: '/hachure/', label: 'Hachure', mark: 'hachure', hint: 'Open format for trust receipts' },
    ] },
  ] },
  { key: 'proof', label: 'Proof', groups: [
    { title: 'Proof and notes', links: [
      { key: 'receipts', href: '/receipts/', label: 'Receipts', hint: 'Recompute real Kontour build bundles' },
      { key: 'trust', href: '/trust/', label: 'Trust', hint: 'What checks catch and miss' },
      { key: 'writing', href: '/writing/', label: 'Writing', hint: 'Runnable notes on checking work' },
    ] },
  ] },
];
