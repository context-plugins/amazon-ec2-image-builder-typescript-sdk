import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of container, such as Docker. */
export const ContainerType = {
  Docker: "DOCKER",
} as const;
export type ContainerType = (typeof ContainerType)[keyof typeof ContainerType] | (string & {});

export const containerTypeSchema: EnumSchema<ContainerType> = s.enumOf<ContainerType>(ContainerType);
