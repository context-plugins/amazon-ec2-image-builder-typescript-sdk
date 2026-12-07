import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyDetailActionIncludeResourcesSchema,
  type LifecyclePolicyDetailActionIncludeResources,
} from "./lifecycle-policy-detail-action-include-resources.js";
import {
  typeEc2ImageBuilderOperationsApiSchema,
  type TypeEc2ImageBuilderOperationsApi,
} from "./type-ec2-image-builder-operations-api.js";

export type LifecyclePolicyDetailAction = {
  /**
   * Specifies the lifecycle action to take. DELETE deletes the image resource and, with
   * includeResources, also removes distributed AMIs, snapshots, or container images. DEPRECATE and
   * DISABLE set the corresponding status on the image resource and, if includeResources.amis is
   * set, on its distributed AMIs.
   */
  type: TypeEc2ImageBuilderOperationsApi;
  includeResources?: LifecyclePolicyDetailActionIncludeResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyDetailActionSchema: Schema<LifecyclePolicyDetailAction> =
  s.object<LifecyclePolicyDetailAction>(
    {
      type: typeEc2ImageBuilderOperationsApiSchema,
      includeResources: s.optional(s.lazy(() => lifecyclePolicyDetailActionIncludeResourcesSchema)),
    },
    { additionalProperties: s.json() },
  );
