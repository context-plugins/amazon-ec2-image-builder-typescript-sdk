import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image creation stage that this workflow applies to. */
export const TypeBuild = {
  Build: "BUILD",
  Test: "TEST",
  Distribution: "DISTRIBUTION",
} as const;
export type TypeBuild = (typeof TypeBuild)[keyof typeof TypeBuild] | (string & {});

export const typeBuildSchema: EnumSchema<TypeBuild> = s.enumOf<TypeBuild>(TypeBuild);
