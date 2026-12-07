import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { systemsManagerAgentSchema, type SystemsManagerAgent } from "./systems-manager-agent.js";

export type AdditionalInstanceConfiguration = {
  systemsManagerAgent?: SystemsManagerAgent;
  /**
   * Use this property to provide commands or a command script to run when you launch your build
   * instance. The userDataOverride property replaces any commands that Image Builder might have
   * added to ensure that Systems Manager is installed on your Linux build instance. If you override
   * the user data, make sure that you add commands to install Systems Manager, if it is not
   * pre-installed on your base image. The user data is always base 64 encoded. For example, the
   * following commands are encoded as IyEvYmluL2Jhc2gKbWtkaXIgLXAgL3Zhci9iYi8KdG91Y2ggL3Zhcg==:
   * #!/bin/bash mkdir -p /var/bb/ touch /var
   */
  userDataOverride?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalInstanceConfigurationSchema: Schema<AdditionalInstanceConfiguration> =
  s.object<AdditionalInstanceConfiguration>(
    {
      systemsManagerAgent: s.optional(s.lazy(() => systemsManagerAgentSchema)),
      userDataOverride: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
