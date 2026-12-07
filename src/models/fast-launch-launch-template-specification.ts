import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FastLaunchLaunchTemplateSpecification = {
  /** The ID of the launch template to use for Windows fast launch for a Windows AMI. */
  launchTemplateId?: string;
  /** The name of the launch template to use for Windows fast launch for a Windows AMI. */
  launchTemplateName?: string;
  /** The version of the launch template to use for Windows fast launch for a Windows AMI. */
  launchTemplateVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fastLaunchLaunchTemplateSpecificationSchema: Schema<FastLaunchLaunchTemplateSpecification> =
  s.object<FastLaunchLaunchTemplateSpecification>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      launchTemplateVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
