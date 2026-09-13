import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import { createStarlightPlugin } from '@wyatt/starlight-kit';

const docsTitlePlugin = createStarlightPlugin({
  name: 'kit-title-override',
  description: 'Sets the docs title from shared config',
  config: {
    labels: { title: 'Kit Title Override' },
  },
  apply(config) {
    return {
      title: config.labels?.title ?? 'My Plugin',
    };
  },
});

export default defineConfig({
  integrations: [
    starlight({
      title: 'Scratch Site',
      sidebar: [{ label: 'Guide', autogenerate: { directory: 'guide' } }],
      plugins: [docsTitlePlugin],
    }),
    mdx(),
  ],
});
