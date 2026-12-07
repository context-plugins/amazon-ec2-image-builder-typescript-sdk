import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentParameterDetail = {
  /** The name of this input parameter. */
  name: string;
  /** The type of input this parameter provides. The currently supported value is "string". */
  type: string;
  /** The default value of this parameter if no input is provided. */
  defaultValue?: string[];
  /** Describes this parameter. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentParameterDetailSchema: Schema<ComponentParameterDetail> =
  s.object<ComponentParameterDetail>(
    {
      name: s.string(),
      type: s.string(),
      defaultValue: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
