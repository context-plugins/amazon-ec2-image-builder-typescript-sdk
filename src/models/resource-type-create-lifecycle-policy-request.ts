import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of Image Builder resource that the lifecycle policy applies to. The resource type
 * determines the allowed rule actions: policies for AMI-based Image Builder images support DELETE,
 * DEPRECATE, and DISABLE, and policies for container-based Image Builder images support only
 * DELETE. You can't change the resource type after creation.
 */
export const ResourceTypeCreateLifecyclePolicyRequest = {
  AmiImage: "AMI_IMAGE",
  ContainerImage: "CONTAINER_IMAGE",
} as const;
export type ResourceTypeCreateLifecyclePolicyRequest =
  | (typeof ResourceTypeCreateLifecyclePolicyRequest)[keyof typeof ResourceTypeCreateLifecyclePolicyRequest]
  | (string & {});

export const resourceTypeCreateLifecyclePolicyRequestSchema: EnumSchema<ResourceTypeCreateLifecyclePolicyRequest> =
  s.enumOf<ResourceTypeCreateLifecyclePolicyRequest>(ResourceTypeCreateLifecyclePolicyRequest);
