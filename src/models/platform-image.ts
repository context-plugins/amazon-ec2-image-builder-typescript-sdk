import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image operating system platform, such as Linux or Windows. */
export const PlatformImage = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformImage = (typeof PlatformImage)[keyof typeof PlatformImage] | (string & {});

export const platformImageSchema: EnumSchema<PlatformImage> = s.enumOf<PlatformImage>(PlatformImage);
