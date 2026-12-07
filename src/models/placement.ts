import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tenancySchema, type Tenancy } from "./tenancy.js";

export type Placement = {
  /** The Availability Zone where your build and test instances will launch. */
  availabilityZone?: string;
  /**
   * The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant
   * hardware. An instance with a tenancy of host runs on a Dedicated Host. If tenancy is set to
   * host, then you can optionally specify one target for placement – either host ID or host
   * resource group ARN. If automatic placement is enabled for your host, and you don't specify any
   * placement target, Amazon EC2 will try to find an available host for your build and test
   * instances.
   */
  tenancy?: Tenancy;
  /**
   * The ID of the Dedicated Host on which build and test instances run. This only applies if
   * tenancy is host.
   */
  hostId?: string;
  /**
   * The Amazon Resource Name (ARN) of the host resource group in which to launch build and test
   * instances. This only applies if tenancy is host.
   */
  hostResourceGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementSchema: Schema<Placement> = s.object<Placement>(
  {
    availabilityZone: s.optional(s.string()),
    tenancy: s.optional(s.lazy(() => tenancySchema)),
    hostId: s.optional(s.string()),
    hostResourceGroupArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
