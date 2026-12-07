import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImagePackage = {
  /** The name of the package that's reported to the operating system package manager. */
  packageName?: string;
  /** The version of the package that's reported to the operating system package manager. */
  packageVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagePackageSchema: Schema<ImagePackage> = s.object<ImagePackage>(
  {
    packageName: s.optional(s.string()),
    packageVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
