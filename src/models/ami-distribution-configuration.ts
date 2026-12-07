import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchPermissionConfigurationSchema,
  type LaunchPermissionConfiguration,
} from "./launch-permission-configuration.js";

export type AmiDistributionConfiguration = {
  /**
   * The name of the output AMI. The name must include the {{ imagebuilder:buildDate }} dynamic tag
   * so that each build produces a uniquely named AMI. If you don't specify a name, Image Builder
   * names the output AMI with the image name followed by the build timestamp, for example my-image
   * 2022-10-26T22-30-05.912619Z.
   */
  name?: string;
  /**
   * The description to apply to the distributed AMI. Image Builder sets this as the output AMI's
   * description in each target Region and account. If you don't specify a description, the AMI in
   * the build Region uses the image recipe's description, if the recipe has one. Copies distributed
   * to other Regions and accounts don't receive a default description.
   */
  description?: string;
  /**
   * The Amazon Web Services account IDs to distribute the AMI to in this Region. Each listed
   * account receives its own copy of the output AMI. If you don't specify accounts, Image Builder
   * distributes the AMI only to your own account.
   */
  targetAccountIds?: string[];
  /** The tags to apply to AMIs distributed to this Region. */
  amiTags?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the KMS key used to encrypt the
   * distributed image. This can be either the Key ARN or the Alias ARN. For more information, see
   * Key identifiers (KeyId) in the Key Management Service Developer Guide.
   */
  kmsKeyId?: string;
  launchPermission?: LaunchPermissionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiDistributionConfigurationSchema: Schema<AmiDistributionConfiguration> =
  s.object<AmiDistributionConfiguration>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      targetAccountIds: s.optional(s.array(s.string())),
      amiTags: s.optional(s.record(s.string(), s.string())),
      kmsKeyId: s.optional(s.string()),
      launchPermission: s.optional(s.lazy(() => launchPermissionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
