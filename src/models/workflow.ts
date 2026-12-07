import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeWorkflowSchema, type TypeWorkflow } from "./type-workflow.js";
import { workflowParameterDetailSchema, type WorkflowParameterDetail } from "./workflow-parameter-detail.js";
import { workflowStateSchema, type WorkflowState } from "./workflow-state.js";

export type Workflow = {
  /** The Amazon Resource Name (ARN) of the workflow resource. */
  arn?: string;
  /** The name of the workflow resource. */
  name?: string;
  /**
   * The workflow resource version. Workflow resources are immutable. To make a change, you can
   * clone a workflow or create a new version.
   */
  version?: string;
  /** The description of the workflow. */
  description?: string;
  /**
   * Describes what change has been made in this version of the workflow, or what makes this version
   * different from other versions of the workflow.
   */
  changeDescription?: string;
  /** The image creation stage that the workflow applies to. */
  type?: TypeWorkflow;
  state?: WorkflowState;
  /** The owner of the workflow resource. */
  owner?: string;
  /** Contains the YAML document content for the workflow. */
  data?: string;
  /**
   * The KMS key identifier used to encrypt the workflow resource. This can be either the Key ARN or
   * the Alias ARN. For more information, see Key identifiers (KeyId) in the Key Management Service
   * Developer Guide.
   */
  kmsKeyId?: string;
  /** The timestamp when Image Builder created the workflow resource. */
  dateCreated?: string;
  /** The tags that apply to the workflow resource. */
  tags?: Record<string, string>;
  /**
   * An array of input parameters that the image workflow uses to control actions or configure
   * settings.
   */
  parameters?: WorkflowParameterDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowSchema: Schema<Workflow> = s.object<Workflow>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    description: s.optional(s.string()),
    changeDescription: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeWorkflowSchema)),
    state: s.optional(s.lazy(() => workflowStateSchema)),
    owner: s.optional(s.string()),
    data: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    parameters: s.optional(s.array(s.lazy(() => workflowParameterDetailSchema))),
  },
  { additionalProperties: s.json() },
);
