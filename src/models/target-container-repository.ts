import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetContainerRepository = {
  /** Specifies the service in which this image was registered. @default "ECR" */
  service?: "ECR";
  /**
   * The name of the container repository where the output container image is stored. Provide the
   * repository name only (a namespace path such as team-a/my-repo is allowed, but not the registry
   * hostname).
   */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetContainerRepositorySchema: Schema<TargetContainerRepository> =
  s.object<TargetContainerRepository>(
    {
      service: s.defaulted(s.literal("ECR"), "ECR"),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
