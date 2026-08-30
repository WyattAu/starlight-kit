export interface SharedConfig {
  /** Base path for the site. */
  base?: string;
  /** Enable or disable a feature flag. */
  features?: Record<string, boolean>;
  /** Custom labels for UI elements. */
  labels?: Record<string, string>;
  /** Arbitrary configuration passed through to plugins. */
  [key: string]: unknown;
}

export const DEFAULT_CONFIG: SharedConfig = {
  base: "/",
  features: {},
  labels: {},
};

export function mergeConfigs(
  defaults: SharedConfig,
  ...overrides: Partial<SharedConfig>[]
): SharedConfig {
  const result: SharedConfig = { ...defaults };

  for (const override of overrides) {
    for (const [key, value] of Object.entries(override)) {
      if (
        key === "features" &&
        typeof value === "object" &&
        value !== null &&
        typeof result.features === "object" &&
        result.features !== null
      ) {
        result.features = { ...result.features, ...value };
      } else if (
        key === "labels" &&
        typeof value === "object" &&
        value !== null &&
        typeof result.labels === "object" &&
        result.labels !== null
      ) {
        result.labels = { ...result.labels, ...value };
      } else {
        (result as Record<string, unknown>)[key] = value;
      }
    }
  }

  return result;
}
