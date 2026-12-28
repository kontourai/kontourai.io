import { applications, disciplines, engine, kits, operatingView } from './products';
import type { ProductMarkSlug } from '../components/ProductMark.astro';

type Entry = { key: string; href: string; label: string; mark?: ProductMarkSlug; hint?: string };
type Group = { title: string; links: Entry[] };
type Menu = { key: string; label: string; groups: Group[] };

const hints = {
  station: 'Review agent code diffs locally',
  fieldwork: 'Review extracted values beside sources',
  'flow-agents': 'Check agent claims against logs',
  console: 'Inspect active runs and checks',
  veritas: 'Check changes against repo standards',
  surface: 'Validate claims, freshness, and gaps',
  survey: 'Record human decisions with provenance',
  flow: 'Gate workflow steps on evidence',
  'builder-kit': 'Plan, review, and verify code',
  'knowledge-kit': 'Track repo notes and history',
};

function product({ key, label, href }: Entry & { key: keyof typeof hints & ProductMarkSlug }): Entry {
  return { key, label, href, mark: key, hint: hints[key] };
}

export const catalog: Menu[] = [
  { key: 'products', label: 'Products', groups: [
    { title: 'Products', links: [...applications, engine, operatingView].map(product) },
  ] },
  { key: 'developers', label: 'Developers', groups: [
    { title: 'Developer tools', links: [
      { key: 'developers', href: '/developers/', label: 'Overview' },
      ...disciplines.map(product),
    ] },
    { title: 'Flow Agents kits', links: kits.map(({ key, href, label }) => ({ key, href, label, hint: hints[key] })) },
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
