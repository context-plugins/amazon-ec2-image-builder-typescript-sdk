import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LatestVersionReferences = {
  /** The latest version Amazon Resource Name (ARN) of the Image Builder resource. */
  latestVersionArn?: string;
  /**
   * The latest version Amazon Resource Name (ARN) with the same major version of the Image Builder
   * resource.
   */
  latestMajorVersionArn?: string;
  /**
   * The latest version Amazon Resource Name (ARN) with the same minor version of the Image Builder
   * resource.
   */
  latestMinorVersionArn?: string;
  /**
   * The latest version Amazon Resource Name (ARN) with the same patch version of the Image Builder
   * resource.
   */
  latestPatchVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const latestVersionReferencesSchema: Schema<LatestVersionReferences> =
  s.object<LatestVersionReferences>(
    {
      latestVersionArn: s.optional(s.string()),
      latestMajorVersionArn: s.optional(s.string()),
      latestMinorVersionArn: s.optional(s.string()),
      latestPatchVersionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
