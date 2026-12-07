import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcrConfiguration = {
  /**
   * The name of the container repository where Image Builder pushes the container image for the
   * vulnerability scan. Provide the repository name only (a namespace path is allowed, but not the
   * registry hostname); the repository must already exist in your account. If you don't specify a
   * repository name, Image Builder creates the default repository
   * image-builder-image-scanning-repository in your account.
   */
  repositoryName?: string;
  /**
   * Tags for Image Builder to apply to the output container image that Amazon Inspector scans. Tags
   * can help you identify and manage your scanned images.
   */
  containerTags?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecrConfigurationSchema: Schema<EcrConfiguration> = s.object<EcrConfiguration>(
  {
    repositoryName: s.optional(s.string()),
    containerTags: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
