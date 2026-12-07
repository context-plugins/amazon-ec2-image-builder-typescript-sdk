import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageScanFindingsFilterSchema, type ImageScanFindingsFilter } from "./image-scan-findings-filter.js";

export type ListImageScanFindingsRequest = {
  /**
   * An array of name value pairs that you can use to filter your results. You can use the following
   * filters to streamline results: imageBuildVersionArn – Filters findings by the image build
   * version that was scanned. imagePipelineArn – Filters findings by the pipeline that created the
   * scanned image. vulnerabilityId – Filters findings by vulnerability ID, for example a CVE ID.
   * severity – Filters findings by severity level. If you don't request a filter, then all findings
   * in your account are listed.
   */
  filters?: ImageScanFindingsFilter[];
  /**
   * The maximum number of items to return in a single request. If you don't specify a value, Image
   * Builder returns up to 25 items. The largest page size that you can request is 100 items. A page
   * can contain fewer items than the maximum, with a nextToken to continue paging.
   */
  maxResults?: number;
  /**
   * A token to specify where to start paginating. Use the nextToken value from a previously
   * truncated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageScanFindingsRequestSchema: Schema<ListImageScanFindingsRequest> =
  s.object<ListImageScanFindingsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => imageScanFindingsFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
