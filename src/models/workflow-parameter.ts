import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowParameter = {
  /** The name of the workflow parameter to set. */
  name: string;
  /** Sets the value for the named workflow parameter. */
  value: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowParameterSchema: Schema<WorkflowParameter> = s.object<WorkflowParameter>(
  {
    name: s.string(),
    value: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
