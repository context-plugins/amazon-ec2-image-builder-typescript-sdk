import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageSchema, type Image } from "./image.js";
import { latestVersionReferencesSchema, type LatestVersionReferences } from "./latest-version-references.js";

export type GetImageResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  image?: Image;
  latestVersionReferences?: LatestVersionReferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageResponseSchema: Schema<GetImageResponse> = s.object<GetImageResponse>(
  {
    requestId: s.optional(s.string()),
    image: s.optional(s.lazy(() => imageSchema)),
    latestVersionReferences: s.optional(s.lazy(() => latestVersionReferencesSchema)),
  },
  { additionalProperties: s.json() },
);
