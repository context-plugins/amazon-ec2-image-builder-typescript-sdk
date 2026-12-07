import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of container, such as "Docker". */
export const ContainerTypeEc2ImageBuilderListcontainerrecipesApi = {
  Docker: "DOCKER",
} as const;
export type ContainerTypeEc2ImageBuilderListcontainerrecipesApi =
  | (typeof ContainerTypeEc2ImageBuilderListcontainerrecipesApi)[keyof typeof ContainerTypeEc2ImageBuilderListcontainerrecipesApi]
  | (string & {});

export const containerTypeEc2ImageBuilderListcontainerrecipesApiSchema: EnumSchema<ContainerTypeEc2ImageBuilderListcontainerrecipesApi> =
  s.enumOf<ContainerTypeEc2ImageBuilderListcontainerrecipesApi>(
    ContainerTypeEc2ImageBuilderListcontainerrecipesApi,
  );
