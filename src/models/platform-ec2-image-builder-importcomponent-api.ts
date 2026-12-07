import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The platform of the component. */
export const PlatformEc2ImageBuilderImportcomponentApi = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformEc2ImageBuilderImportcomponentApi =
  | (typeof PlatformEc2ImageBuilderImportcomponentApi)[keyof typeof PlatformEc2ImageBuilderImportcomponentApi]
  | (string & {});

export const platformEc2ImageBuilderImportcomponentApiSchema: EnumSchema<PlatformEc2ImageBuilderImportcomponentApi> =
  s.enumOf<PlatformEc2ImageBuilderImportcomponentApi>(PlatformEc2ImageBuilderImportcomponentApi);
