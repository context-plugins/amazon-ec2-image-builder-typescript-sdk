import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";

export type CreateImageRecipeResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the image recipe that was created by this request. */
  imageRecipeArn?: string;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createImageRecipeResponseSchema: Schema<CreateImageRecipeResponse> =
  s.object<CreateImageRecipeResponse>(
    {
      requestId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      imageRecipeArn: s.optional(s.string()),
      latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
