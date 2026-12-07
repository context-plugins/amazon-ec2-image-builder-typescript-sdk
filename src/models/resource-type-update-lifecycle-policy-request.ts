import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of image resource that the lifecycle policy applies to. The value must match the
 * policy's existing resource type. You can't change the resource type of an existing lifecycle
 * policy.
 */
export const ResourceTypeUpdateLifecyclePolicyRequest = {
  AmiImage: "AMI_IMAGE",
  ContainerImage: "CONTAINER_IMAGE",
} as const;
export type ResourceTypeUpdateLifecyclePolicyRequest =
  | (typeof ResourceTypeUpdateLifecyclePolicyRequest)[keyof typeof ResourceTypeUpdateLifecyclePolicyRequest]
  | (string & {});

export const resourceTypeUpdateLifecyclePolicyRequestSchema: EnumSchema<ResourceTypeUpdateLifecyclePolicyRequest> =
  s.enumOf<ResourceTypeUpdateLifecyclePolicyRequest>(ResourceTypeUpdateLifecyclePolicyRequest);
