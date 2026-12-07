import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amiDistributionConfigurationSchema,
  type AmiDistributionConfiguration,
} from "./ami-distribution-configuration.js";
import {
  containerDistributionConfigurationSchema,
  type ContainerDistributionConfiguration,
} from "./container-distribution-configuration.js";
import { fastLaunchConfigurationSchema, type FastLaunchConfiguration } from "./fast-launch-configuration.js";
import {
  launchTemplateConfigurationSchema,
  type LaunchTemplateConfiguration,
} from "./launch-template-configuration.js";
import { s3ExportConfigurationSchema, type S3ExportConfiguration } from "./s3-export-configuration.js";
import {
  ssmParameterConfigurationSchema,
  type SsmParameterConfiguration,
} from "./ssm-parameter-configuration.js";

export type Distribution = {
  /** The target Region. */
  region: string;
  amiDistributionConfiguration?: AmiDistributionConfiguration;
  containerDistributionConfiguration?: ContainerDistributionConfiguration;
  /** The License Manager Configuration to associate with the AMI in the specified Region. */
  licenseConfigurationArns?: string[];
  /**
   * A group of launchTemplateConfiguration settings that apply to image distribution for specified
   * accounts.
   */
  launchTemplateConfigurations?: LaunchTemplateConfiguration[];
  s3ExportConfiguration?: S3ExportConfiguration;
  /** The Windows faster-launching configurations to use for AMI distribution. */
  fastLaunchConfigurations?: FastLaunchConfiguration[];
  /**
   * Contains settings to update Amazon Web Services Systems Manager (SSM) Parameter Store
   * Parameters with output AMI IDs from the build by target Region.
   */
  ssmParameterConfigurations?: SsmParameterConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionSchema: Schema<Distribution> = s.object<Distribution>(
  {
    region: s.string(),
    amiDistributionConfiguration: s.optional(s.lazy(() => amiDistributionConfigurationSchema)),
    containerDistributionConfiguration: s.optional(s.lazy(() => containerDistributionConfigurationSchema)),
    licenseConfigurationArns: s.optional(s.array(s.string())),
    launchTemplateConfigurations: s.optional(s.array(s.lazy(() => launchTemplateConfigurationSchema))),
    s3ExportConfiguration: s.optional(s.lazy(() => s3ExportConfigurationSchema)),
    fastLaunchConfigurations: s.optional(s.array(s.lazy(() => fastLaunchConfigurationSchema))),
    ssmParameterConfigurations: s.optional(s.array(s.lazy(() => ssmParameterConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
