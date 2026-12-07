import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetContainerRepositorySchema,
  type TargetContainerRepository,
} from "./target-container-repository.js";

export type ContainerDistributionConfiguration = {
  /** The description of the container distribution configuration. */
  description?: string;
  /**
   * Tags that Image Builder applies to the distributed container image in the target repository.
   * These are repository image tags, not resource tags.
   */
  containerTags?: string[];
  targetRepository: TargetContainerRepository;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerDistributionConfigurationSchema: Schema<ContainerDistributionConfiguration> =
  s.object<ContainerDistributionConfiguration>(
    {
      description: s.optional(s.string()),
      containerTags: s.optional(s.array(s.string())),
      targetRepository: targetContainerRepositorySchema,
    },
    { additionalProperties: s.json() },
  );
