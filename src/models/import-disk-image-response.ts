import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportDiskImageResponse = {
  /** The client token that uniquely identifies the request. */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the Image Builder image resource that this request created.
   * The AMI doesn't exist yet when the response returns. The import runs asynchronously, and the
   * output AMI appears in the image's output resources when the import completes.
   */
  imageBuildVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importDiskImageResponseSchema: Schema<ImportDiskImageResponse> =
  s.object<ImportDiskImageResponse>(
    {
      clientToken: s.optional(s.string()),
      imageBuildVersionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
