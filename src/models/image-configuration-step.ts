import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The image configuration step where the failure occurred. Image Builder sets this property when
 * the failure happened during post-distribution configuration, such as launch template updates or
 * virtual machine (VM) export. This property doesn't appear for failures that occurred while Image
 * Builder copied the image to the Region.
 */
export const ImageConfigurationStep = {
  AssociateLicenses: "ASSOCIATE_LICENSES",
  UpdateLaunchTemplates: "UPDATE_LAUNCH_TEMPLATES",
  PutSsmParameters: "PUT_SSM_PARAMETERS",
  UpdateFastLaunchConfigurations: "UPDATE_FAST_LAUNCH_CONFIGURATIONS",
  ExportAmi: "EXPORT_AMI",
} as const;
export type ImageConfigurationStep =
  | (typeof ImageConfigurationStep)[keyof typeof ImageConfigurationStep]
  | (string & {});

export const imageConfigurationStepSchema: EnumSchema<ImageConfigurationStep> =
  s.enumOf<ImageConfigurationStep>(ImageConfigurationStep);
