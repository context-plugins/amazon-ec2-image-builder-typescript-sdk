import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LogsSchema, type S3Logs } from "./s3-logs.js";

export type Logging = {
  s3Logs?: S3Logs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingSchema: Schema<Logging> = s.object<Logging>(
  {
    s3Logs: s.optional(s.lazy(() => s3LogsSchema)),
  },
  { additionalProperties: s.json() },
);
