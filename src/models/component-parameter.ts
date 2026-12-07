import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentParameter = {
  /** The name of the component parameter to set. */
  name: string;
  /** Sets the value for the named component parameter. */
  value: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentParameterSchema: Schema<ComponentParameter> = s.object<ComponentParameter>(
  {
    name: s.string(),
    value: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
