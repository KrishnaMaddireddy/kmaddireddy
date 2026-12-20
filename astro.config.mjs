// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kmaddireddy.com',
  integrations: [sitemap({
      filter: (page) => !page.includes('/admin'),
      // Hand-made pages in public/ that Astro doesn't build itself.
      customPages: [
        'https://kmaddireddy.com/apps/spendquery/architecture/',
        'https://kmaddireddy.com/apps/spendquery/docs/',
        'https://kmaddireddy.com/apps/spendquery/docs/01-overview',
        'https://kmaddireddy.com/apps/spendquery/docs/02-system-architecture',
        'https://kmaddireddy.com/apps/spendquery/docs/03-question-to-answer',
        'https://kmaddireddy.com/apps/spendquery/docs/04-data-platform',
        'https://kmaddireddy.com/apps/spendquery/docs/05-ontology',
        'https://kmaddireddy.com/apps/spendquery/docs/06-taxonomy',
        'https://kmaddireddy.com/apps/spendquery/docs/07-knowledge',
        'https://kmaddireddy.com/apps/spendquery/docs/08-rag-and-retrieval',
        'https://kmaddireddy.com/apps/spendquery/docs/09-semantic-layer',
        'https://kmaddireddy.com/apps/spendquery/docs/10-ai-agents',
        'https://kmaddireddy.com/apps/spendquery/docs/11-mcp-connector',
        'https://kmaddireddy.com/apps/spendquery/docs/12-ai-evals',
        'https://kmaddireddy.com/apps/spendquery/docs/13-ai-guardrails',
        'https://kmaddireddy.com/apps/spendquery/docs/14-tests-and-operations',
        'https://kmaddireddy.com/apps/spendquery/docs/15-ci-cd',
        'https://kmaddireddy.com/apps/spendquery/docs/16-stack-and-decisions',
        'https://kmaddireddy.com/apps/spendquery/docs/17-lessons',
      ],
    })],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
