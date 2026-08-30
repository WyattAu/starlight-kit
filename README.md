# @wyatt/starlight-kit

Starlight plugin development kit — shared configuration, plugin factory, and boilerplate for Astro/Starlight plugins.

## Installation

```bash
npm install @wyatt/starlight-kit
```

## Usage

### Creating a Plugin

```ts
import { createStarlightPlugin } from "@wyatt/starlight-kit";

const myPlugin = createStarlightPlugin({
  name: "my-starlight-plugin",
  description: "A custom Starlight plugin",
  config: {
    labels: {
      title: "My Plugin",
    },
  },
  apply(config) {
    return {
      title: config.labels?.title ?? "My Plugin",
    };
  },
});

export default myPlugin;
```

### Merging Shared Configurations

```ts
import { mergeConfigs, DEFAULT_CONFIG } from "@wyatt/starlight-kit";

const customConfig = mergeConfigs(
  DEFAULT_CONFIG,
  { base: "/docs/" },
  { features: { darkMode: true } },
);
```

## License

MIT OR Apache-2.0
