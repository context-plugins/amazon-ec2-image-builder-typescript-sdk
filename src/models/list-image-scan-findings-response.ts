import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageScanFindingSchema, type ImageScanFinding } from "./image-scan-finding.js";

export type ListImageScanFindingsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The image scan findings for your account that meet your request filter criteria. */
  findings?: ImageScanFinding[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageScanFindingsResponseSchema: Schema<ListImageScanFindingsResponse> =
  s.object<ListImageScanFindingsResponse>(
    {
      requestId: s.optional(s.string()),
      findings: s.optional(s.array(s.lazy(() => imageScanFindingSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
