import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The platform of the image recipe. */
export const PlatformImageRecipe = {
  Windows: "Windows",
  Linux: "Linux",
  MacOs: "macOS",
} as const;
export type PlatformImageRecipe =
  | (typeof PlatformImageRecipe)[keyof typeof PlatformImageRecipe]
  | (string & {});

export const platformImageRecipeSchema: EnumSchema<PlatformImageRecipe> =
  s.enumOf<PlatformImageRecipe>(PlatformImageRecipe);
