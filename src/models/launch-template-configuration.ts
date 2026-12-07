import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateConfiguration = {
  /** Identifies the Amazon EC2 launch template to use. */
  launchTemplateId: string;
  /** The account ID that this configuration applies to. */
  accountId?: string;
  /**
   * Specifies whether to make the new launch template version that Image Builder creates the
   * default version of the launch template. If you don't set a value, Image Builder treats it as
   * true.
   */
  setDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateConfigurationSchema: Schema<LaunchTemplateConfiguration> =
  s.object<LaunchTemplateConfiguration>(
    {
      launchTemplateId: s.string(),
      accountId: s.optional(s.string()),
      setDefaultVersion: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
