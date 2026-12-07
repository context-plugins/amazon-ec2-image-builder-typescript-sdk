import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the component denotes whether the component is used to build the image, or only to
 * test it.
 */
export const TypeEc2ImageBuilderImportcomponentApi = {
  Build: "BUILD",
  Test: "TEST",
} as const;
export type TypeEc2ImageBuilderImportcomponentApi =
  | (typeof TypeEc2ImageBuilderImportcomponentApi)[keyof typeof TypeEc2ImageBuilderImportcomponentApi]
  | (string & {});

export const typeEc2ImageBuilderImportcomponentApiSchema: EnumSchema<TypeEc2ImageBuilderImportcomponentApi> =
  s.enumOf<TypeEc2ImageBuilderImportcomponentApi>(TypeEc2ImageBuilderImportcomponentApi);
