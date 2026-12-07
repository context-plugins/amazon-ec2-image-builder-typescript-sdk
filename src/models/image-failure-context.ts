import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentFailureContextSchema, type ComponentFailureContext } from "./component-failure-context.js";
import {
  distributionFailureContextSchema,
  type DistributionFailureContext,
} from "./distribution-failure-context.js";
import { imageStatusSchema, type ImageStatus } from "./image-status.js";

export type ImageFailureContext = {
  /**
   * The status that the image had when the failure occurred. This indicates the stage of the image
   * creation process where the image failed, for example BUILDING or DISTRIBUTING.
   */
  imageStatus?: ImageStatus;
  /** The unique identifier of the workflow execution that was running when the image failed. */
  workflowExecutionId?: string;
  /**
   * The Amazon Resource Name (ARN) of the workflow build version that was running when the image
   * failed.
   */
  workflowArn?: string;
  /** The unique identifier of the workflow step execution that failed. */
  stepExecutionId?: string;
  /** The name of the workflow step that failed, as it appears in the workflow document. */
  failedStep?: string;
  componentFailure?: ComponentFailureContext;
  distributionFailure?: DistributionFailureContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageFailureContextSchema: Schema<ImageFailureContext> = s.object<ImageFailureContext>(
  {
    imageStatus: s.optional(s.lazy(() => imageStatusSchema)),
    workflowExecutionId: s.optional(s.string()),
    workflowArn: s.optional(s.string()),
    stepExecutionId: s.optional(s.string()),
    failedStep: s.optional(s.string()),
    componentFailure: s.optional(s.lazy(() => componentFailureContextSchema)),
    distributionFailure: s.optional(s.lazy(() => distributionFailureContextSchema)),
  },
  { additionalProperties: s.json() },
);
