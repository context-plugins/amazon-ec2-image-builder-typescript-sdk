import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SystemsManagerAgent = {
  /**
   * Specifies whether the Systems Manager agent is removed from your final build image before Image
   * Builder creates the new AMI. If true, the agent is removed. If false, the agent is kept, so
   * that it's included in the AMI. If you don't set this property, Image Builder removes the agent
   * only if Image Builder installed the agent during the build. An agent that was pre-installed on
   * the base image is kept.
   */
  uninstallAfterBuild?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemsManagerAgentSchema: Schema<SystemsManagerAgent> = s.object<SystemsManagerAgent>(
  {
    uninstallAfterBuild: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
