import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The component type specifies whether Image Builder uses the component to build the image or only
 * to test it.
 */
export const Type = {
  Build: "BUILD",
  Test: "TEST",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
