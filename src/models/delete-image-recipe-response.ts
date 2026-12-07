import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteImageRecipeResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the image recipe that was deleted. */
  imageRecipeArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteImageRecipeResponseSchema: Schema<DeleteImageRecipeResponse> =
  s.object<DeleteImageRecipeResponse>(
    {
      requestId: s.optional(s.string()),
      imageRecipeArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
