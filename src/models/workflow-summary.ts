import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeBuildSchema, type TypeBuild } from "./type-build.js";
import { workflowStateSchema, type WorkflowState } from "./workflow-state.js";

export type WorkflowSummary = {
  /** The Amazon Resource Name (ARN) of the workflow resource. */
  arn?: string;
  /** The name of the workflow. */
  name?: string;
  /** The version of the workflow. */
  version?: string;
  /** Describes the workflow. */
  description?: string;
  /** The change description for the current version of the workflow resource. */
  changeDescription?: string;
  /** The image creation stage that this workflow applies to. */
  type?: TypeBuild;
  /** The owner of the workflow resource. */
  owner?: string;
  state?: WorkflowState;
  /** The original creation date of the workflow resource. */
  dateCreated?: string;
  /** Contains a list of tags that are defined for the workflow. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowSummarySchema: Schema<WorkflowSummary> = s.object<WorkflowSummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    description: s.optional(s.string()),
    changeDescription: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeBuildSchema)),
    owner: s.optional(s.string()),
    state: s.optional(s.lazy(() => workflowStateSchema)),
    dateCreated: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
