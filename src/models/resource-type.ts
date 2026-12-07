import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resources the lifecycle policy targets. */
export const ResourceType = {
  AmiImage: "AMI_IMAGE",
  ContainerImage: "CONTAINER_IMAGE",
} as const;
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType] | (string & {});

export const resourceTypeSchema: EnumSchema<ResourceType> = s.enumOf<ResourceType>(ResourceType);
