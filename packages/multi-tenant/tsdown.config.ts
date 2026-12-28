import { defineConfig } from 'tsdown'

export default defineConfig([{
  entry: {
    index: 'src/index.ts',
    cli: 'src/cli/main.ts',
    platform: 'src/platform/main.ts',
    admin: 'src/platform/admin-cli.ts',
    'kubernetes-reference': '../../charts/kubernetes-reference.ts',
  },
  format: ['esm'],
  platform: 'node',
  target: 'es2024',
  dts: { entry: ['src/index.ts'] },
  sourcemap: true,
  clean: true,
  outDir: 'dist',
  treeshake: {
    // Drop unused external `import "zod"` side-effect statements from bundled .d.mts while keeping full JS tree-shaking.
    moduleSideEffects: [{ test: /^zod(?:\/|$)/, external: true, sideEffects: false }],
  },
  deps: {
    alwaysBundle: ['openid-client', 'oauth4webapi', 'jose', /^zod(?:\/|$)/],
    onlyBundle: ['openid-client', 'oauth4webapi', /^zod(?:\/|$)/],
    // Validation stays internal: the installed-package type smoke rejects leaked schema dependencies.
    dts: { alwaysBundle: ['openid-client', 'oauth4webapi', 'jose'], neverBundle: [/^zod(?:\/|$)/] },
  },
}, {
  entry: { install: '../../charts/install.ts' },
  format: ['esm'],
  platform: 'node',
  target: 'es2024',
  outDir: 'charts',
  dts: false,
  clean: false,
  deps: {
    alwaysBundle: [/^zod(?:\/|$)/],
    onlyBundle: [/^zod(?:\/|$)/],
  },
}])
