import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Logs = {
  /**
   * The name of an existing Amazon S3 bucket where Image Builder saves build logs. The bucket isn't
   * validated when you create or update the configuration, and Image Builder doesn't create it. The
   * instance profile associated with this infrastructure configuration must have permission to
   * write to the bucket.
   */
  s3BucketName?: string;
  /**
   * The Amazon S3 key prefix under which Image Builder writes build and test logs in the bucket.
   */
  s3KeyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LogsSchema: Schema<S3Logs> = s.object<S3Logs>(
  {
    s3BucketName: s.optional(s.string()),
    s3KeyPrefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
