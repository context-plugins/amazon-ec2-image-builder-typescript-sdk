import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";
import { workflowSchema, type Workflow } from "./workflow.js";

export type GetWorkflowResponse = {
  workflow?: Workflow;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowResponseSchema: Schema<GetWorkflowResponse> = s.object<GetWorkflowResponse>(
  {
    workflow: s.optional(s.lazy(() => workflowSchema)),
    latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
  },
  { additionalProperties: s.json() },
);
