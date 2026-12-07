import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentVersionSchema, type ComponentVersion } from "./component-version.js";

export type ListComponentsResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The list of component semantic versions. The semantic version has four nodes: ../. You can
   * assign values for the first three, and can filter on all of them.
   */
  componentVersionList?: ComponentVersion[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentsResponseSchema: Schema<ListComponentsResponse> = s.object<ListComponentsResponse>(
  {
    requestId: s.optional(s.string()),
    componentVersionList: s.optional(s.array(s.lazy(() => componentVersionSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
