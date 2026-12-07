import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageFormatSchema, type DiskImageFormat } from "./disk-image-format.js";

export type S3ExportConfiguration = {
  /**
   * The name of the role that grants VM Import/Export permission to export images to your S3
   * bucket.
   */
  roleName: string;
  /**
   * Export the updated image to one of the following supported disk image formats: Virtual Hard
   * Disk (VHD) – Compatible with Citrix Xen and Microsoft Hyper-V virtualization products.
   * Stream-optimized ESX Virtual Machine Disk (VMDK) – Compatible with VMware ESX and VMware
   * vSphere versions 4, 5, and 6. Raw – Raw format.
   */
  diskImageFormat: DiskImageFormat;
  /** The S3 bucket in which to store the output disk images for your VM. */
  s3Bucket: string;
  /** The Amazon S3 path for the bucket where the output disk images for your VM are stored. */
  s3Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ExportConfigurationSchema: Schema<S3ExportConfiguration> = s.object<S3ExportConfiguration>(
  {
    roleName: s.string(),
    diskImageFormat: diskImageFormatSchema,
    s3Bucket: s.string(),
    s3Prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
