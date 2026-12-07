import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the lifecycle action that was identified for the resource. */
export const Name = {
  Available: "AVAILABLE",
  Delete: "DELETE",
  Deprecate: "DEPRECATE",
  Disable: "DISABLE",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
