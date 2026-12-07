import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteContainerRecipeResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the container recipe that was deleted. */
  containerRecipeArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContainerRecipeResponseSchema: Schema<DeleteContainerRecipeResponse> =
  s.object<DeleteContainerRecipeResponse>(
    {
      requestId: s.optional(s.string()),
      containerRecipeArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
