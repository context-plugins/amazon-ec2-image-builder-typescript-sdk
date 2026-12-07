import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the operating system platform when you use a custom base image. Container recipes
 * support only the Linux and Windows platforms.
 */
export const PlatformOverride = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformOverride = (typeof PlatformOverride)[keyof typeof PlatformOverride] | (string & {});

export const platformOverrideSchema: EnumSchema<PlatformOverride> =
  s.enumOf<PlatformOverride>(PlatformOverride);
