import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformImageRecipeSchema, type PlatformImageRecipe } from "./platform-image-recipe.js";

export type ImageRecipeSummary = {
  /** The Amazon Resource Name (ARN) of the image recipe. */
  arn?: string;
  /** The name of the image recipe. */
  name?: string;
  /** The platform of the image recipe. */
  platform?: PlatformImageRecipe;
  /** The owner of the image recipe. */
  owner?: string;
  /** The base image of the image recipe. */
  parentImage?: string;
  /** The date on which this image recipe was created. */
  dateCreated?: string;
  /** The tags of the image recipe. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageRecipeSummarySchema: Schema<ImageRecipeSummary> = s.object<ImageRecipeSummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformImageRecipeSchema)),
    owner: s.optional(s.string()),
    parentImage: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
