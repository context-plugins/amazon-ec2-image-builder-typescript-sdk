import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageTestsConfiguration = {
  /**
   * Specifies whether tests run after building the image. When enabled, tests run after the image
   * build and before image distribution. Defaults to true.
   */
  imageTestsEnabled?: boolean;
  /**
   * The maximum time in minutes that tests are permitted to run. If you don't specify a value,
   * Image Builder stores and returns 720. The timeout property is not currently active. This value
   * is ignored.
   */
  timeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageTestsConfigurationSchema: Schema<ImageTestsConfiguration> =
  s.object<ImageTestsConfiguration>(
    {
      imageTestsEnabled: s.optional(s.boolean()),
      timeoutMinutes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
