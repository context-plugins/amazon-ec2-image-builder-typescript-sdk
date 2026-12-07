import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerRecipeSchema, type ContainerRecipe } from "./container-recipe.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";

export type GetContainerRecipeResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  containerRecipe?: ContainerRecipe;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerRecipeResponseSchema: Schema<GetContainerRecipeResponse> =
  s.object<GetContainerRecipeResponse>(
    {
      requestId: s.optional(s.string()),
      containerRecipe: s.optional(s.lazy(() => containerRecipeSchema)),
      latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
