import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeSchema, type VolumeType } from "./volume-type.js";

export type EbsInstanceBlockDeviceSpecification = {
  /** Specifies whether to encrypt the device. */
  encrypted?: boolean;
  /** Specifies whether to delete the associated device on termination. */
  deleteOnTermination?: boolean;
  /** The IOPS value for the device. Required only when volumeType is io1 or io2. */
  iops?: number;
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the KMS key to use when encrypting the
   * device. This can be either the Key ARN or the Alias ARN. For more information, see Key
   * identifiers (KeyId) in the Key Management Service Developer Guide.
   */
  kmsKeyId?: string;
  /** The snapshot that defines the device contents. */
  snapshotId?: string;
  /** Overrides the volume size for the device. */
  volumeSize?: number;
  /** Overrides the volume type for the device. */
  volumeType?: VolumeType;
  /** For GP3 volumes only – The throughput in MiB/s that the volume supports. */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsInstanceBlockDeviceSpecificationSchema: Schema<EbsInstanceBlockDeviceSpecification> =
  s.object<EbsInstanceBlockDeviceSpecification>(
    {
      encrypted: s.optional(s.boolean()),
      deleteOnTermination: s.optional(s.boolean()),
      iops: s.optional(s.int()),
      kmsKeyId: s.optional(s.string()),
      snapshotId: s.optional(s.string()),
      volumeSize: s.optional(s.int()),
      volumeType: s.optional(s.lazy(() => volumeTypeSchema)),
      throughput: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
