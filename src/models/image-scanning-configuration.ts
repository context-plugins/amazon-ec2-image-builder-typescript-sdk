import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecrConfigurationSchema, type EcrConfiguration } from "./ecr-configuration.js";
import { imageScanningTypeSchema, type ImageScanningType } from "./image-scanning-type.js";
import { scanResultConditionSchema, type ScanResultCondition } from "./scan-result-condition.js";

export type ImageScanningConfiguration = {
  /**
   * Specifies whether Amazon Inspector scans for vulnerabilities when you create a new image. You
   * must also enable image tests. For AMI output, imageScanningTypes sets whether Amazon Inspector
   * scans the test instance or the output AMI. For container output, Amazon Inspector scans the
   * container image that Image Builder pushes to the Amazon ECR repository from your
   * ecrConfiguration settings. To use container image scans, you must activate Amazon Inspector for
   * Amazon ECR scanning in your account. The Image Builder ListImageScanFindings operation returns
   * the findings of these scans.
   */
  imageScanningEnabled?: boolean;
  ecrConfiguration?: EcrConfiguration;
  /**
   * The type of vulnerability scan that Image Builder runs for AMI output when imageScanningEnabled
   * is true. Specify a single value. If you omit imageScanningTypes, Image Builder uses
   * TEST_INSTANCE_CVE. The scan types work as follows: With TEST_INSTANCE_CVE, Amazon Inspector
   * scans the test instance during image tests. To use this scan, you must activate Amazon
   * Inspector for Amazon EC2 scanning in your account. The Image Builder ListImageScanFindings
   * operation returns the findings. With ON_DEMAND_AMI_CVE, Amazon Inspector starts an on-demand
   * scan of the output AMI during image tests. To use this sc
   */
  imageScanningTypes?: ImageScanningType[];
  scanResultCondition?: ScanResultCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanningConfigurationSchema: Schema<ImageScanningConfiguration> =
  s.object<ImageScanningConfiguration>(
    {
      imageScanningEnabled: s.optional(s.boolean()),
      ecrConfiguration: s.optional(s.lazy(() => ecrConfigurationSchema)),
      imageScanningTypes: s.optional(s.array(s.lazy(() => imageScanningTypeSchema))),
      scanResultCondition: s.optional(s.lazy(() => scanResultConditionSchema)),
    },
    { additionalProperties: s.json() },
  );
