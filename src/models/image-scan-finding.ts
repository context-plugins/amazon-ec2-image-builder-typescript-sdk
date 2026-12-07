import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inspectorScoreDetailsSchema, type InspectorScoreDetails } from "./inspector-score-details.js";
import {
  packageVulnerabilityDetailsSchema,
  type PackageVulnerabilityDetails,
} from "./package-vulnerability-details.js";
import { remediationSchema, type Remediation } from "./remediation.js";

export type ImageScanFinding = {
  /** The Amazon Web Services account ID that's associated with the finding. */
  awsAccountId?: string;
  /**
   * The Amazon Resource Name (ARN) of the image build version that's associated with the finding.
   */
  imageBuildVersionArn?: string;
  /** The Amazon Resource Name (ARN) of the image pipeline that's associated with the finding. */
  imagePipelineArn?: string;
  /**
   * The type of the finding. Image Builder looks for findings of the type PACKAGE_VULNERABILITY
   * that apply to output images, and excludes other types.
   */
  type?: string;
  /** The description of the finding. */
  description?: string;
  /** The title of the finding. */
  title?: string;
  remediation?: Remediation;
  /**
   * The severity of the finding. For more information, see Severity levels for Amazon Inspector
   * findings in the Amazon Inspector User Guide.
   */
  severity?: string;
  /** The date and time when the finding was first observed. */
  firstObservedAt?: Date;
  /** The timestamp when the finding was last updated. */
  updatedAt?: Date;
  /** The score that Amazon Inspector assigned for the finding. */
  inspectorScore?: number;
  inspectorScoreDetails?: InspectorScoreDetails;
  packageVulnerabilityDetails?: PackageVulnerabilityDetails;
  /**
   * Details about whether a fix is available for any of the packages that are identified in the
   * finding through a version update. Valid values include: YES – A fix is available for all of the
   * packages identified in the finding. NO – No fix is available. PARTIAL – A fix is available for
   * some, but not all, of the packages identified in the finding.
   */
  fixAvailable?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanFindingSchema: Schema<ImageScanFinding> = s.object<ImageScanFinding>(
  {
    awsAccountId: s.optional(s.string()),
    imageBuildVersionArn: s.optional(s.string()),
    imagePipelineArn: s.optional(s.string()),
    type: s.optional(s.string()),
    description: s.optional(s.string()),
    title: s.optional(s.string()),
    remediation: s.optional(s.lazy(() => remediationSchema)),
    severity: s.optional(s.string()),
    firstObservedAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    inspectorScore: s.optional(s.float64()),
    inspectorScoreDetails: s.optional(s.lazy(() => inspectorScoreDetailsSchema)),
    packageVulnerabilityDetails: s.optional(s.lazy(() => packageVulnerabilityDetailsSchema)),
    fixAvailable: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
