import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicySummarySchema, type LifecyclePolicySummary } from "./lifecycle-policy-summary.js";

export type ListLifecyclePoliciesResponse = {
  /**
   * A list of lifecycle policies in your Amazon Web Services account that meet the criteria
   * specified in the request.
   */
  lifecyclePolicySummaryList?: LifecyclePolicySummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLifecyclePoliciesResponseSchema: Schema<ListLifecyclePoliciesResponse> =
  s.object<ListLifecyclePoliciesResponse>(
    {
      lifecyclePolicySummaryList: s.optional(s.array(s.lazy(() => lifecyclePolicySummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
