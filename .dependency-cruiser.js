// Enforces the layers described in docs/architecture.md.
const PHONE = '(^|/)node_modules/(react|react-dom|react-native|expo)([-/]|$)|(^|/)node_modules/@(react-native|expo)';

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'plain-typescript',
      comment: 'domain/ and shared/lib/ do not depend on React, React Native or Expo.',
      severity: 'error',
      from: { path: '^src/(features/[^/]+/domain|shared/lib)/' },
      to: { path: PHONE },
    },
    {
      name: 'domain-is-the-core',
      comment: 'domain/ does not know who shows or stores its data.',
      severity: 'error',
      from: { path: '^src/features/[^/]+/domain/' },
      to: { path: '^src/(app/|features/[^/]+/(data|ui)/|shared/(?!lib/))' },
    },
    {
      name: 'data-without-ui',
      severity: 'error',
      from: { path: '^src/features/[^/]+/data/' },
      to: { path: '^src/(app/|features/[^/]+/ui/|shared/(ui|theme)/)' },
    },
    {
      name: 'features-through-their-index',
      comment: 'A feature uses another one only through its index.ts.',
      severity: 'error',
      from: { path: '^src/features/([^/]+)/' },
      to: { path: '^src/features/', pathNot: '^src/features/($1/|[^/]+/index\\.ts$)' },
    },
    {
      name: 'routes-through-the-index',
      comment: 'A route uses a feature only through its index.ts.',
      severity: 'error',
      from: { path: '^src/app/' },
      to: { path: '^src/features/', pathNot: '^src/features/[^/]+/index\\.ts$' },
    },
    {
      name: 'nothing-imports-routes',
      severity: 'error',
      from: { path: '^src/(features|shared)/' },
      to: { path: '^src/app/' },
    },
    {
      name: 'shared-without-features',
      severity: 'error',
      from: { path: '^src/shared/' },
      to: { path: '^src/features/' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: { extensions: ['.ts', '.tsx', '.js', '.json'] },
  },
};
