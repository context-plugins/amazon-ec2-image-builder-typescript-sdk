import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentParameterSchema, type ComponentParameter } from "./component-parameter.js";

export type ComponentConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the component. You can specify a build version ARN, or a
   * component version ARN whose version segments can use x wildcards, for example 1.x.x.
   */
  componentArn: string;
  /**
   * A group of parameter settings that Image Builder uses to configure the component for a specific
   * recipe. You must supply a value for every component parameter that has no default value, and
   * you can only supply parameters that the component defines.
   */
  parameters?: ComponentParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentConfigurationSchema: Schema<ComponentConfiguration> = s.object<ComponentConfiguration>(
  {
    componentArn: s.string(),
    parameters: s.optional(s.array(s.lazy(() => componentParameterSchema))),
  },
  { additionalProperties: s.json() },
);
