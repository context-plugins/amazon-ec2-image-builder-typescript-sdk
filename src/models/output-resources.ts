import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amiSchema, type Ami } from "./ami.js";
import { containerSchema, type Container } from "./container.js";

export type OutputResources = {
  /**
   * The Amazon EC2 AMIs created by this image. The list contains one entry per AMI, including
   * copies that distribution created in each target Amazon Web Services Region and account.
   */
  amis?: Ami[];
  /**
   * The container images that Image Builder created when it built this image, stored in the output
   * Amazon ECR repository.
   */
  containers?: Container[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputResourcesSchema: Schema<OutputResources> = s.object<OutputResources>(
  {
    amis: s.optional(s.array(s.lazy(() => amiSchema))),
    containers: s.optional(s.array(s.lazy(() => containerSchema))),
  },
  { additionalProperties: s.json() },
);
