import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceMetadataOptions = {
  /**
   * Indicates whether a signed token header is required for instance metadata retrieval requests.
   * The values affect the response as follows: required – When you retrieve the IAM role
   * credentials, version 2.0 credentials are returned in all cases. optional – You can include a
   * signed token header in your request to retrieve instance metadata, or you can leave it out. If
   * you include it, version 2.0 credentials are returned for the IAM role. Otherwise, version 1.0
   * credentials are returned. If you don't set a value, the EC2 launch default applies to the build
   * and test instances. That default depends on
   */
  httpTokens?: string;
  /**
   * Limit the number of hops that an instance metadata request can traverse to reach its
   * destination. If you don't set a value, the EC2 launch default for the instance applies. If HTTP
   * tokens are required, container image builds need a minimum of two hops.
   */
  httpPutResponseHopLimit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMetadataOptionsSchema: Schema<InstanceMetadataOptions> =
  s.object<InstanceMetadataOptions>(
    {
      httpTokens: s.optional(s.string()),
      httpPutResponseHopLimit: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
