import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWorkflowResponse = {
  /** The Amazon Resource Name (ARN) of the workflow resource that this request deleted. */
  workflowBuildVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWorkflowResponseSchema: Schema<DeleteWorkflowResponse> = s.object<DeleteWorkflowResponse>(
  {
    workflowBuildVersionArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
