import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEc2ImageBuilderGetComponentApiSchema,
  type StatusEc2ImageBuilderGetComponentApi,
} from "./status-ec2-image-builder-get-component-api.js";

export type ComponentState = {
  /**
   * The current state of the component. Components with a status of DEPRECATED or DISABLED can't be
   * added to new recipes.
   */
  status?: StatusEc2ImageBuilderGetComponentApi;
  /** Describes how or why the component changed state. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentStateSchema: Schema<ComponentState> = s.object<ComponentState>(
  {
    status: s.optional(s.lazy(() => statusEc2ImageBuilderGetComponentApiSchema)),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
