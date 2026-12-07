import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filter resources based on either AGE or COUNT. You can only use the count filter with the DELETE
 * action type.
 */
export const TypeLifecyclePolicyDetailFilter = {
  Age: "AGE",
  Count: "COUNT",
} as const;
export type TypeLifecyclePolicyDetailFilter =
  | (typeof TypeLifecyclePolicyDetailFilter)[keyof typeof TypeLifecyclePolicyDetailFilter]
  | (string & {});

export const typeLifecyclePolicyDetailFilterSchema: EnumSchema<TypeLifecyclePolicyDetailFilter> =
  s.enumOf<TypeLifecyclePolicyDetailFilter>(TypeLifecyclePolicyDetailFilter);
