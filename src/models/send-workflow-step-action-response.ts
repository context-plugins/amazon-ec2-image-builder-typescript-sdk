import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendWorkflowStepActionResponse = {
  /**
   * The unique identifier for the workflow step that received the action, as specified in the
   * request.
   */
  stepExecutionId?: string;
  /** The Amazon Resource Name (ARN) of the image build version that received the action request. */
  imageBuildVersionArn?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendWorkflowStepActionResponseSchema: Schema<SendWorkflowStepActionResponse> =
  s.object<SendWorkflowStepActionResponse>(
    {
      stepExecutionId: s.optional(s.string()),
      imageBuildVersionArn: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
