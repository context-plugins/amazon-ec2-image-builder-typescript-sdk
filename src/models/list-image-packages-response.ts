import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imagePackageSchema, type ImagePackage } from "./image-package.js";

export type ListImagePackagesResponse = {
  /** The request ID that uniquely identifies this request. */
  requestId?: string;
  /** The list of Image Packages returned in the response. */
  imagePackageList?: ImagePackage[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImagePackagesResponseSchema: Schema<ListImagePackagesResponse> =
  s.object<ListImagePackagesResponse>(
    {
      requestId: s.optional(s.string()),
      imagePackageList: s.optional(s.array(s.lazy(() => imagePackageSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
