import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system platform of the image version, for example "Windows" or "Linux". */
export const PlatformEc2ImageBuilderListImagesApi = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformEc2ImageBuilderListImagesApi =
  | (typeof PlatformEc2ImageBuilderListImagesApi)[keyof typeof PlatformEc2ImageBuilderListImagesApi]
  | (string & {});

export const platformEc2ImageBuilderListImagesApiSchema: EnumSchema<PlatformEc2ImageBuilderListImagesApi> =
  s.enumOf<PlatformEc2ImageBuilderListImagesApi>(PlatformEc2ImageBuilderListImagesApi);
