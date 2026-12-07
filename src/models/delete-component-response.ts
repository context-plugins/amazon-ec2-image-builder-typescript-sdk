import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteComponentResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the component build version that this request deleted. */
  componentBuildVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteComponentResponseSchema: Schema<DeleteComponentResponse> =
  s.object<DeleteComponentResponse>(
    {
      requestId: s.optional(s.string()),
      componentBuildVersionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
