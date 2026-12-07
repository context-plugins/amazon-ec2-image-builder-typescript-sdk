import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageScanFindingsFilter = {
  /**
   * The name of the image scan finding filter. Filter names are case-sensitive. Valid filter names
   * are: imageBuildVersionArn – Filters findings by the image build version that was scanned.
   * imagePipelineArn – Filters findings by the pipeline that created the scanned image.
   * vulnerabilityId – Filters findings by vulnerability ID, for example a CVE ID. severity –
   * Filters findings by severity level.
   */
  name?: string;
  /** The filter values. Filter values are case-sensitive. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanFindingsFilterSchema: Schema<ImageScanFindingsFilter> =
  s.object<ImageScanFindingsFilter>(
    {
      name: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
