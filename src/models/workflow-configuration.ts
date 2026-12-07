import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { onFailureSchema, type OnFailure } from "./on-failure.js";
import { workflowParameterSchema, type WorkflowParameter } from "./workflow-parameter.js";

export type WorkflowConfiguration = {
  /** The Amazon Resource Name (ARN) of the workflow resource. */
  workflowArn: string;
  /**
   * Contains parameter values for each of the parameters that the workflow document defined for the
   * workflow resource.
   */
  parameters?: WorkflowParameter[];
  /**
   * Test workflows are defined within named runtime groups called parallel groups. The parallel
   * group is the named group that contains this test workflow. Test workflows within a parallel
   * group can run at the same time. Image Builder starts up to five test workflows in the group at
   * the same time, and starts additional workflows as others complete, until all workflows in the
   * group have completed. This field only applies for test workflows.
   */
  parallelGroup?: string;
  /**
   * The action to take if the workflow fails. With CONTINUE, a failed workflow is logged and image
   * creation proceeds to the next workflow. If you don't set a value, the image build fails when
   * the workflow fails. You can only set this property for test workflows.
   */
  onFailure?: OnFailure;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowConfigurationSchema: Schema<WorkflowConfiguration> = s.object<WorkflowConfiguration>(
  {
    workflowArn: s.string(),
    parameters: s.optional(s.array(s.lazy(() => workflowParameterSchema))),
    parallelGroup: s.optional(s.string()),
    onFailure: s.optional(s.lazy(() => onFailureSchema)),
  },
  { additionalProperties: s.json() },
);
