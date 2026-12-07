import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterImageOptions = {
  /**
   * Specifies whether Secure Boot is enabled for the output AMI. The default value is true. To
   * disable Secure Boot for custom unsigned drivers, set this value to false.
   */
  secureBootEnabled?: boolean;
  /**
   * A Base64-encoded representation of the non-volatile UEFI variable store. You can specify this
   * parameter only when secureBootEnabled is true or unspecified. You can inspect and modify the
   * UEFI data by using the python-uefivars tool on GitHub. For more information, see UEFI variables
   * for Amazon EC2 instances.
   */
  uefiData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerImageOptionsSchema: Schema<RegisterImageOptions> = s.object<RegisterImageOptions>(
  {
    secureBootEnabled: s.optional(s.boolean()),
    uefiData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
