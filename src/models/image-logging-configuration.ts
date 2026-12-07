import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageLoggingConfiguration = {
  /**
   * The log group name that Image Builder uses for image creation. If not specified, the log group
   * name defaults to /aws/imagebuilder/image-name.
   */
  logGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageLoggingConfigurationSchema: Schema<ImageLoggingConfiguration> =
  s.object<ImageLoggingConfiguration>(
    {
      logGroupName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
