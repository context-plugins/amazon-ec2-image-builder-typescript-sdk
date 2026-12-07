import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelImageCreationResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the image whose creation this request canceled. */
  imageBuildVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelImageCreationResponseSchema: Schema<CancelImageCreationResponse> =
  s.object<CancelImageCreationResponse>(
    {
      requestId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      imageBuildVersionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
