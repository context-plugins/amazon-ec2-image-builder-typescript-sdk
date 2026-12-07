import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";

export type CreateContainerRecipeResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** Returns the Amazon Resource Name (ARN) of the container recipe that the request created. */
  containerRecipeArn?: string;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerRecipeResponseSchema: Schema<CreateContainerRecipeResponse> =
  s.object<CreateContainerRecipeResponse>(
    {
      requestId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      containerRecipeArn: s.optional(s.string()),
      latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
