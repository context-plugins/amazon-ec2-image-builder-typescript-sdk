import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoDisablePolicy = {
  /**
   * The number of consecutive scheduled image pipeline executions that must fail before Image
   * Builder automatically disables the pipeline.
   */
  failureCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoDisablePolicySchema: Schema<AutoDisablePolicy> = s.object<AutoDisablePolicy>(
  {
    failureCount: s.int(),
  },
  { additionalProperties: s.json() },
);
