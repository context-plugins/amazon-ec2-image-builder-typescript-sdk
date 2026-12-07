import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentSchema, type Component } from "./component.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";

export type GetComponentResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  component?: Component;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComponentResponseSchema: Schema<GetComponentResponse> = s.object<GetComponentResponse>(
  {
    requestId: s.optional(s.string()),
    component: s.optional(s.lazy(() => componentSchema)),
    latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
  },
  { additionalProperties: s.json() },
);
