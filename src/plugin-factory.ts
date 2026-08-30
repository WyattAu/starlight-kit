import type { StarlightPlugin } from "@astrojs/starlight/types";
import type { SharedConfig } from "./shared-config.js";
import { DEFAULT_CONFIG, mergeConfigs } from "./shared-config.js";

export interface PluginDefinition {
  /** Unique name for the plugin. */
  name: string;
  /** Human-readable description. */
  description?: string;
  /** Shared configuration for the plugin. */
  config?: Partial<SharedConfig>;
  /** Callback that returns Starlight config overrides. */
  apply: (config: SharedConfig) => Record<string, unknown>;
}

export function createStarlightPlugin(definition: PluginDefinition): StarlightPlugin {
  const merged = mergeConfigs(DEFAULT_CONFIG, definition.config ?? {});

  return {
    name: definition.name,
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        const starlightConfig = definition.apply(merged);
        updateConfig({ starlight: starlightConfig });
      },
    },
  };
}
