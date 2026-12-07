import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeBuildSchema, type TypeBuild } from "./type-build.js";

export type WorkflowVersion = {
  /** The Amazon Resource Name (ARN) of the workflow resource. */
  arn?: string;
  /** The name of the workflow. */
  name?: string;
  /** The semantic version of the workflow resource. The format includes three nodes: ... */
  version?: string;
  /** Describes the workflow. */
  description?: string;
  /** The image creation stage that this workflow applies to. */
  type?: TypeBuild;
  /** The owner of the workflow resource. */
  owner?: string;
  /** The timestamp when Image Builder created the workflow version. */
  dateCreated?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowVersionSchema: Schema<WorkflowVersion> = s.object<WorkflowVersion>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    description: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeBuildSchema)),
    owner: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
