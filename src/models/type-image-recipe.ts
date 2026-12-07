import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The output image type. For an image recipe, this is always AMI. Container images are built from
 * container recipes, a separate resource. This field isn't currently returned in responses.
 */
export const TypeImageRecipe = {
  Ami: "AMI",
  Docker: "DOCKER",
} as const;
export type TypeImageRecipe = (typeof TypeImageRecipe)[keyof typeof TypeImageRecipe] | (string & {});

export const typeImageRecipeSchema: EnumSchema<TypeImageRecipe> = s.enumOf<TypeImageRecipe>(TypeImageRecipe);
