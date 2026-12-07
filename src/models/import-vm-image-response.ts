import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportVmImageResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Image Builder image resource that this request created.
   * Image Builder records the AMI from the VM import task in the image's output resources after the
   * task completes.
   */
  imageArn?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importVmImageResponseSchema: Schema<ImportVmImageResponse> = s.object<ImportVmImageResponse>(
  {
    requestId: s.optional(s.string()),
    imageArn: s.optional(s.string()),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
