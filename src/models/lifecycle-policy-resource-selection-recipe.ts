import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecyclePolicyResourceSelectionRecipe = {
  /** The name of an Image Builder recipe that the lifecycle policy uses for resource selection. */
  name: string;
  /** The version of the Image Builder recipe specified by the name field. */
  semanticVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyResourceSelectionRecipeSchema: Schema<LifecyclePolicyResourceSelectionRecipe> =
  s.object<LifecyclePolicyResourceSelectionRecipe>(
    {
      name: s.string(),
      semanticVersion: s.string(),
    },
    { additionalProperties: s.json() },
  );
