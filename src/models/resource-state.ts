import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusResourceStateSchema, type StatusResourceState } from "./status-resource-state.js";

export type ResourceState = {
  /**
   * The status to which you want to move the image resource. Set the status to AVAILABLE to restore
   * an image that's currently deprecated or disabled.
   */
  status?: StatusResourceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStateSchema: Schema<ResourceState> = s.object<ResourceState>(
  {
    status: s.optional(s.lazy(() => statusResourceStateSchema)),
  },
  { additionalProperties: s.json() },
);
