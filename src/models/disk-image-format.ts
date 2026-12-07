import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Export the updated image to one of the following supported disk image formats: Virtual Hard Disk
 * (VHD) – Compatible with Citrix Xen and Microsoft Hyper-V virtualization products.
 * Stream-optimized ESX Virtual Machine Disk (VMDK) – Compatible with VMware ESX and VMware vSphere
 * versions 4, 5, and 6. Raw – Raw format.
 */
export const DiskImageFormat = {
  Vmdk: "VMDK",
  Raw: "RAW",
  Vhd: "VHD",
} as const;
export type DiskImageFormat = (typeof DiskImageFormat)[keyof typeof DiskImageFormat] | (string & {});

export const diskImageFormatSchema: EnumSchema<DiskImageFormat> = s.enumOf<DiskImageFormat>(DiskImageFormat);
