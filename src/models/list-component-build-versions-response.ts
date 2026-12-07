import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentSummarySchema, type ComponentSummary } from "./component-summary.js";

export type ListComponentBuildVersionsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The list of component summaries. Each summary represents one build version of the specified
   * component version, or of the components that your account owns if you didn't specify an ARN.
   * Deprecated build versions aren't included.
   */
  componentSummaryList?: ComponentSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentBuildVersionsResponseSchema: Schema<ListComponentBuildVersionsResponse> =
  s.object<ListComponentBuildVersionsResponse>(
    {
      requestId: s.optional(s.string()),
      componentSummaryList: s.optional(s.array(s.lazy(() => componentSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
