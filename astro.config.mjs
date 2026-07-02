import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://autowright.dev',
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: false },
    speedInsights: { enabled: false },
    imageService: true,
  }),
  integrations: [
    starlight({
      title: 'Autowright',
      description: 'Self-healing Playwright automation — failures become pull requests',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        replacesTitle: true,
      },
      social: {
        github: 'https://github.com/nawaaz-korvol/autowright-v3',
      },
      editLink: {
        baseUrl: 'https://github.com/nawaaz-korvol/autowright-v3/edit/main/apps/website/',
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 },
      components: {
        ThemeSelect: './src/components/overrides/ThemeSelect.astro',
      },
      head: [
        { tag: 'link', attrs: { rel: 'stylesheet', href: '/fonts/fonts.css' } },
      ],
      customCss: ['./src/styles/theme.css'],
      pagefind: true,
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        defaultProps: {
          wrap: true,
          overridesByLang: {
            'bash,sh,shell': { frame: 'terminal' },
          },
        },
        styleOverrides: {
          borderRadius: '0.5rem',
          codeFontFamily: 'var(--sl-font-mono)',
        },
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Introduction', slug: 'getting-started/introduction' },
            { label: 'Installation', slug: 'getting-started/installation' },
            { label: 'Quick Start', slug: 'getting-started/quick-start' },
          ],
        },
        {
          label: 'Concepts',
          items: [
            { label: 'How It Works', slug: 'concepts/how-it-works' },
            { label: 'Error Classification', slug: 'concepts/error-classification' },
            { label: 'Artifacts', slug: 'concepts/artifacts' },
            { label: 'Fix Lifecycle', slug: 'concepts/fix-lifecycle' },
          ],
        },
        {
          label: 'Packages',
          items: [
            { label: 'Browser Package', slug: 'packages/browser' },
            { label: 'Coordination Service', slug: 'packages/service' },
            { label: 'Fixer', slug: 'packages/fixer' },
            { label: 'Dashboard', slug: 'packages/dashboard' },
          ],
        },
        {
          label: 'API Reference',
          items: [
            { label: 'Browser API', slug: 'api/browser-api' },
            { label: 'Types', slug: 'api/types' },
            { label: 'Service HTTP API', slug: 'api/service-api' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Migrating from Playwright', slug: 'guides/migrating-from-playwright' },
            { label: 'CI/CD Integration', slug: 'guides/ci-cd-integration' },
            { label: 'Debugging Failures', slug: 'guides/debugging-failures' },
            { label: 'Cost Management', slug: 'guides/cost-management' },
            { label: 'Best Practices', slug: 'guides/best-practices' },
          ],
        },
        {
          label: 'Examples',
          items: [
            { label: 'Basic Scraper', slug: 'examples/basic-scraper' },
            { label: 'Login Flow', slug: 'examples/login-flow' },
            { label: 'Scheduled Scraper', slug: 'examples/scheduled-scraper' },
            { label: 'End-to-End Demo', slug: 'examples/chaos-demo' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Configuration', slug: 'reference/configuration' },
            { label: 'Environment Variables', slug: 'reference/environment-variables' },
            { label: 'Self-Hosting', slug: 'reference/self-hosting' },
          ],
        },
      ],
    }),
    react(),
    tailwind(),
  ],
});
