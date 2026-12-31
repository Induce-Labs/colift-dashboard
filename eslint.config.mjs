import next from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

// Every domain and feature. Add new ones here so their boundary is enforced.
const MODULES = [
  'domains/memory',
  'domains/experimental-board',
  'domains/sketchboard',
  'domains/agents/socials',
  'domains/agents/outcome',
  'domains/agents/outbound',
  'domains/agents/seo',
  'domains/agents/code',
  'domains/agents/ads',
  'features/todo',
  'features/calendar',
  'features/tasks',
  'features/analytics',
];

const restrict = (patterns) => ({ 'no-restricted-imports': ['error', { patterns }] });

const noDeepImports = {
  regex: '^@/(domains/(agents/[^/]+|(?!agents/)[^/]+)|features/[^/]+)/(?!manifest$).+',
  message: "Import a domain or feature only through its index.ts (or manifest).",
};

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'public/**', 'src/legacy/**', 'next-env.d.ts'] },
  ...next,
  ...typescript,
  { rules: { 'import/no-cycle': 'error' } },
  { files: ['app/**/*.{ts,tsx}'], rules: restrict([noDeepImports]) },
  {
    files: ['src/core/**/*.{ts,tsx}', 'src/shared/**/*.{ts,tsx}', 'src/integrations/**/*.{ts,tsx}'],
    rules: restrict([
      { regex: '^@/(domains|features)/', message: 'Core, shared and integrations must not depend on domains.' },
      { regex: '^(\\.\\./)+(domains|features)/', message: 'Core, shared and integrations must not depend on domains.' },
    ]),
  },
  ...MODULES.map((name) => ({
    files: [`src/${name}/**/*.{ts,tsx}`],
    rules: restrict([
      {
        regex: `^@/(domains|features)/(?!${name.replace(/^(domains|features)\//, '')}(/|$))`,
        message: 'Domains and features must not import each other. Use a contract in @/shared/types.',
      },
      // Inside a module use relative paths, but never climb out of it.
      { regex: '^(\\.\\./){2,}', message: 'Use an @/ alias to leave your own folder.' },
    ]),
  })),
];

export default config;
