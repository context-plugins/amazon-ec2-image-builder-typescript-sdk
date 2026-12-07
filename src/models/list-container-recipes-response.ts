import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerRecipeSummarySchema, type ContainerRecipeSummary } from "./container-recipe-summary.js";

export type ListContainerRecipesResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The list of container recipes returned for the request. */
  containerRecipeSummaryList?: ContainerRecipeSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContainerRecipesResponseSchema: Schema<ListContainerRecipesResponse> =
  s.object<ListContainerRecipesResponse>(
    {
      requestId: s.optional(s.string()),
      containerRecipeSummaryList: s.optional(s.array(s.lazy(() => containerRecipeSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
