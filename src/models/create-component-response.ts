import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";

export type CreateComponentResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the component that the request created. */
  componentBuildVersionArn?: string;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createComponentResponseSchema: Schema<CreateComponentResponse> =
  s.object<CreateComponentResponse>(
    {
      requestId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      componentBuildVersionArn: s.optional(s.string()),
      latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
