import Link from 'next/link';
import { NavIcon } from '@/shared/components/NavIcon';

const tabs = [
  [undefined, 'memory', 'Memory Hub'],
  ['company-knowledge', 'company-knowledge', 'Company Knowledge'],
  ['added-items', 'contexto', 'Added Items'],
  ['collections', 'collections', 'Collections'],
  ['brain', 'brain', 'Brain'],
  ['connectors', 'connectors', 'Connectors'],
  ['mcp', 'memory-mcp', 'Memory MCP'],
] as const;

export function MemoryNav({ active }: { active?: string }) {
  return (
    <nav className="memory-subnav" aria-label="Memory sections">
      {tabs.map(([section, icon, label]) => (
        <Link key={icon} className="memory-tab" href={section ? `/memory/${section}` : '/memory'} aria-current={section === active ? 'page' : undefined}>
          <NavIcon id={icon} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
