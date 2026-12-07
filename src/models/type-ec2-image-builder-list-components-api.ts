import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the component denotes whether the component is used to build the image or only to
 * test it.
 */
export const TypeEc2ImageBuilderListComponentsApi = {
  Build: "BUILD",
  Test: "TEST",
} as const;
export type TypeEc2ImageBuilderListComponentsApi =
  | (typeof TypeEc2ImageBuilderListComponentsApi)[keyof typeof TypeEc2ImageBuilderListComponentsApi]
  | (string & {});

export const typeEc2ImageBuilderListComponentsApiSchema: EnumSchema<TypeEc2ImageBuilderListComponentsApi> =
  s.enumOf<TypeEc2ImageBuilderListComponentsApi>(TypeEc2ImageBuilderListComponentsApi);
