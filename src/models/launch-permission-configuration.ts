import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchPermissionConfiguration = {
  /**
   * The Amazon Web Services account IDs to grant launch permission to. Each listed account can use
   * the distributed AMI to launch instances.
   */
  userIds?: string[];
  /**
   * The name of the group that you want to grant launch permission to. The only supported value is
   * all, which makes the distributed AMI public.
   */
  userGroups?: string[];
  /**
   * The ARN for an Amazon Web Services Organization that you want to share your AMI with. For more
   * information, see What is Organizations?.
   */
  organizationArns?: string[];
  /**
   * The ARN for an Organizations organizational unit (OU) that you want to share your AMI with. For
   * more information about key concepts for Organizations, see Organizations terminology and
   * concepts.
   */
  organizationalUnitArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchPermissionConfigurationSchema: Schema<LaunchPermissionConfiguration> =
  s.object<LaunchPermissionConfiguration>(
    {
      userIds: s.optional(s.array(s.string())),
      userGroups: s.optional(s.array(s.string())),
      organizationArns: s.optional(s.array(s.string())),
      organizationalUnitArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
