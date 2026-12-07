import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether this image produces an AMI or a container image. */
export const TypeEc2ImageBuilderGetimageApi = {
  Ami: "AMI",
  Docker: "DOCKER",
} as const;
export type TypeEc2ImageBuilderGetimageApi =
  | (typeof TypeEc2ImageBuilderGetimageApi)[keyof typeof TypeEc2ImageBuilderGetimageApi]
  | (string & {});

export const typeEc2ImageBuilderGetimageApiSchema: EnumSchema<TypeEc2ImageBuilderGetimageApi> =
  s.enumOf<TypeEc2ImageBuilderGetimageApi>(TypeEc2ImageBuilderGetimageApi);
