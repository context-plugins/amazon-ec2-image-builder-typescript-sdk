import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system platform for the imported VM. */
export const PlatformEc2ImageBuilderImportvmimageApi = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformEc2ImageBuilderImportvmimageApi =
  | (typeof PlatformEc2ImageBuilderImportvmimageApi)[keyof typeof PlatformEc2ImageBuilderImportvmimageApi]
  | (string & {});

export const platformEc2ImageBuilderImportvmimageApiSchema: EnumSchema<PlatformEc2ImageBuilderImportvmimageApi> =
  s.enumOf<PlatformEc2ImageBuilderImportvmimageApi>(PlatformEc2ImageBuilderImportvmimageApi);
