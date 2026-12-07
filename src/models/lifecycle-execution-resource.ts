import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleExecutionResourceActionSchema,
  type LifecycleExecutionResourceAction,
} from "./lifecycle-execution-resource-action.js";
import {
  lifecycleExecutionResourceStateSchema,
  type LifecycleExecutionResourceState,
} from "./lifecycle-execution-resource-state.js";
import {
  lifecycleExecutionSnapshotResourceSchema,
  type LifecycleExecutionSnapshotResource,
} from "./lifecycle-execution-snapshot-resource.js";

export type LifecycleExecutionResource = {
  /** The account that owns the impacted resource. */
  accountId?: string;
  /**
   * Identifies the impacted resource. The resource ID depends on the type of resource, as follows.
   * Image Builder image resources: Amazon Resource Name (ARN) Distributed AMIs: AMI ID Container
   * images distributed to an ECR repository: image URI or SHA Digest
   */
  resourceId?: string;
  state?: LifecycleExecutionResourceState;
  action?: LifecycleExecutionResourceAction;
  /** The Amazon Web Services Region where the lifecycle execution resource is stored. */
  region?: string;
  /** A list of associated resource snapshots for the impacted resource if it’s an AMI. */
  snapshots?: LifecycleExecutionSnapshotResource[];
  /**
   * For an impacted container image, this identifies a list of URIs for associated container images
   * distributed to ECR repositories.
   */
  imageUris?: string[];
  /** The starting timestamp from the lifecycle action that was applied to the resource. */
  startTime?: Date;
  /** The ending timestamp from the lifecycle action that was applied to the resource. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleExecutionResourceSchema: Schema<LifecycleExecutionResource> =
  s.object<LifecycleExecutionResource>(
    {
      accountId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      state: s.optional(s.lazy(() => lifecycleExecutionResourceStateSchema)),
      action: s.optional(s.lazy(() => lifecycleExecutionResourceActionSchema)),
      region: s.optional(s.string()),
      snapshots: s.optional(s.array(s.lazy(() => lifecycleExecutionSnapshotResourceSchema))),
      imageUris: s.optional(s.array(s.string())),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
