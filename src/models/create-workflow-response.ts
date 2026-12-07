import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";

export type CreateWorkflowResponse = {
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the workflow resource that the request created. */
  workflowBuildVersionArn?: string;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkflowResponseSchema: Schema<CreateWorkflowResponse> = s.object<CreateWorkflowResponse>(
  {
    clientToken: s.optional(s.string()),
    workflowBuildVersionArn: s.optional(s.string()),
    latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
  },
  { additionalProperties: s.json() },
);
