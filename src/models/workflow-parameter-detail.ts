import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkflowParameterDetail = {
  /** The name of this input parameter. */
  name: string;
  /**
   * The type of input this parameter provides. Supported values are string, integer, boolean, and
   * stringList.
   */
  type: string;
  /** The default value of this parameter if no input is provided. */
  defaultValue?: string[];
  /** Describes this parameter. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowParameterDetailSchema: Schema<WorkflowParameterDetail> =
  s.object<WorkflowParameterDetail>(
    {
      name: s.string(),
      type: s.string(),
      defaultValue: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
