import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the lifecycle action to take. DELETE deletes the image resource and, with
 * includeResources, also removes distributed AMIs, snapshots, or container images. DEPRECATE and
 * DISABLE set the corresponding status on the image resource and, if includeResources.amis is set,
 * on its distributed AMIs.
 */
export const TypeEc2ImageBuilderOperationsApi = {
  Delete: "DELETE",
  Deprecate: "DEPRECATE",
  Disable: "DISABLE",
} as const;
export type TypeEc2ImageBuilderOperationsApi =
  | (typeof TypeEc2ImageBuilderOperationsApi)[keyof typeof TypeEc2ImageBuilderOperationsApi]
  | (string & {});

export const typeEc2ImageBuilderOperationsApiSchema: EnumSchema<TypeEc2ImageBuilderOperationsApi> =
  s.enumOf<TypeEc2ImageBuilderOperationsApi>(TypeEc2ImageBuilderOperationsApi);
