import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ImageScanningType = {
  TestInstanceCve: "TEST_INSTANCE_CVE",
  OnDemandAmiCve: "ON_DEMAND_AMI_CVE",
} as const;
export type ImageScanningType = (typeof ImageScanningType)[keyof typeof ImageScanningType] | (string & {});

export const imageScanningTypeSchema: EnumSchema<ImageScanningType> =
  s.enumOf<ImageScanningType>(ImageScanningType);
