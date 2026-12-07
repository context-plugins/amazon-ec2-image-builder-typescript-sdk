import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ebsInstanceBlockDeviceSpecificationSchema,
  type EbsInstanceBlockDeviceSpecification,
} from "./ebs-instance-block-device-specification.js";

export type InstanceBlockDeviceMapping = {
  /** The device to which these mappings apply. */
  deviceName?: string;
  ebs?: EbsInstanceBlockDeviceSpecification;
  /** The virtual device name for instance ephemeral devices. */
  virtualName?: string;
  /** Specifies a mapping to remove from the base image. */
  noDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceBlockDeviceMappingSchema: Schema<InstanceBlockDeviceMapping> =
  s.object<InstanceBlockDeviceMapping>(
    {
      deviceName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => ebsInstanceBlockDeviceSpecificationSchema)),
      virtualName: s.optional(s.string()),
      noDevice: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
