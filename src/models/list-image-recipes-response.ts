import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageRecipeSummarySchema, type ImageRecipeSummary } from "./image-recipe-summary.js";

export type ListImageRecipesResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * A list of ImageRecipeSummary objects that contain identifying characteristics for the image
   * recipe, such as the name, the Amazon Resource Name (ARN), and the date created, along with
   * other key details.
   */
  imageRecipeSummaryList?: ImageRecipeSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageRecipesResponseSchema: Schema<ListImageRecipesResponse> =
  s.object<ListImageRecipesResponse>(
    {
      requestId: s.optional(s.string()),
      imageRecipeSummaryList: s.optional(s.array(s.lazy(() => imageRecipeSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
