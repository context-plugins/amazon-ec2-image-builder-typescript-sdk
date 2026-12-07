import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageFailureContextSchema, type ImageFailureContext } from "./image-failure-context.js";
import {
  statusEc2ImageBuilderGetimageApiSchema,
  type StatusEc2ImageBuilderGetimageApi,
} from "./status-ec2-image-builder-getimage-api.js";

export type ImageState = {
  /**
   * The status of the image. A new image moves through build, test, and distribution statuses
   * during creation, and ends in the AVAILABLE, FAILED, or CANCELLED state. The DEPRECATED,
   * DISABLED, and DELETED statuses come from later resource management actions.
   */
  status?: StatusEc2ImageBuilderGetimageApi;
  /** The reason for the status of the image. */
  reason?: string;
  failureContext?: ImageFailureContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageStateSchema: Schema<ImageState> = s.object<ImageState>(
  {
    status: s.optional(s.lazy(() => statusEc2ImageBuilderGetimageApiSchema)),
    reason: s.optional(s.string()),
    failureContext: s.optional(s.lazy(() => imageFailureContextSchema)),
  },
  { additionalProperties: s.json() },
);
