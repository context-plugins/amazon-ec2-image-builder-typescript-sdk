import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WindowsConfiguration = {
  /**
   * The 1-based index that specifies which Windows edition to install from a multi-edition Windows
   * ISO file. A Windows ISO can contain a .wim file with multiple image indexes, each representing
   * a different edition.
   */
  imageIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const windowsConfigurationSchema: Schema<WindowsConfiguration> = s.object<WindowsConfiguration>(
  {
    imageIndex: s.int(),
  },
  { additionalProperties: s.json() },
);
