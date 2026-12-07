import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FastLaunchSnapshotConfiguration = {
  /**
   * The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.
   */
  targetResourceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fastLaunchSnapshotConfigurationSchema: Schema<FastLaunchSnapshotConfiguration> =
  s.object<FastLaunchSnapshotConfiguration>(
    {
      targetResourceCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
