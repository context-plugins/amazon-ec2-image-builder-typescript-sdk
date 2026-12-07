import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyResourceSelectionRecipeSchema,
  type LifecyclePolicyResourceSelectionRecipe,
} from "./lifecycle-policy-resource-selection-recipe.js";

export type LifecyclePolicyResourceSelection = {
  /**
   * A list of recipes that are used as selection criteria for the output images that the lifecycle
   * policy applies to.
   */
  recipes?: LifecyclePolicyResourceSelectionRecipe[];
  /**
   * A list of tags that are used as selection criteria for the Image Builder image resources that
   * the lifecycle policy applies to.
   */
  tagMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyResourceSelectionSchema: Schema<LifecyclePolicyResourceSelection> =
  s.object<LifecyclePolicyResourceSelection>(
    {
      recipes: s.optional(s.array(s.lazy(() => lifecyclePolicyResourceSelectionRecipeSchema))),
      tagMap: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
