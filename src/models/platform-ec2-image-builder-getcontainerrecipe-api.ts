import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The system platform for the container. Container recipes support only the Linux and Windows
 * platforms.
 */
export const PlatformEc2ImageBuilderGetcontainerrecipeApi = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformEc2ImageBuilderGetcontainerrecipeApi =
  | (typeof PlatformEc2ImageBuilderGetcontainerrecipeApi)[keyof typeof PlatformEc2ImageBuilderGetcontainerrecipeApi]
  | (string & {});

export const platformEc2ImageBuilderGetcontainerrecipeApiSchema: EnumSchema<PlatformEc2ImageBuilderGetcontainerrecipeApi> =
  s.enumOf<PlatformEc2ImageBuilderGetcontainerrecipeApi>(PlatformEc2ImageBuilderGetcontainerrecipeApi);
