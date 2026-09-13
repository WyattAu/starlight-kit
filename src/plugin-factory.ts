import type { SharedConfig } from "./shared-config.js";
import { DEFAULT_CONFIG, mergeConfigs } from "./shared-config.js";

export interface PluginDefinition {
  /** Unique name for the plugin. */
  name: string;
  /** Human-readable description for the plugin. */
  description?: string;
  /** Shared configuration for the plugin. */
  config?: Partial<SharedConfig>;
  /** Callback that returns Starlight config overrides. */
  apply: (config: SharedConfig) => Record<string, unknown>;
}

/** Context passed to the Starlight `config:setup` plugin hook. */
export interface ConfigSetupContext {
  updateConfig: (config: Record<string, unknown>) => void;
}

/**
 * Minimal structural type for a Starlight plugin, kept local so the kit does
 * not need `@astrojs/starlight` installed to build.
 */
export interface StarlightPlugin {
  name: string;
  hooks: {
    "config:setup"(context: ConfigSetupContext): void;
  };
}

export function createStarlightPlugin(definition: PluginDefinition): StarlightPlugin {
  const merged = mergeConfigs(DEFAULT_CONFIG, definition.config ?? {});

  return {
    name: definition.name,
    hooks: {
      "config:setup"({ updateConfig }) {
        updateConfig(definition.apply(merged));
      },
    },
  };
}
