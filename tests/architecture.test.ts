import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { groups } from '../app/(workspace)/_registry';

const modules = groups.flatMap((group) => group.items);

describe('module registry', () => {
  it('has unique ids and routes', () => {
    expect(new Set(modules.map((m) => m.id)).size).toBe(modules.length);
    expect(new Set(modules.map((m) => m.href)).size).toBe(modules.length);
  });

  it.each(modules)('$title has a route page', ({ href, sections }) => {
    const page = sections ? '[[...section]]/page.tsx' : 'page.tsx';
    expect(existsSync(`app/(workspace)${href}/${page}`)).toBe(true);
  });
});
