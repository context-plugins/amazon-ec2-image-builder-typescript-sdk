import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartImagePipelineExecutionRequest = {
  /** The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke. */
  imagePipelineArn: string;
  /**
   * A unique, case-sensitive identifier you provide to ensure that the operation runs no more than
   * one time. If you retry a request with the same client token, Image Builder returns the original
   * response without running the operation again. For more information, see Ensuring idempotency in
   * the Amazon EC2 API Reference.
   */
  clientToken: string;
  /**
   * The tags for Image Builder to apply to the image resource that's created when pipeline
   * execution starts.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImagePipelineExecutionRequestSchema: Schema<StartImagePipelineExecutionRequest> =
  s.object<StartImagePipelineExecutionRequest>(
    {
      imagePipelineArn: s.string(),
      clientToken: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
