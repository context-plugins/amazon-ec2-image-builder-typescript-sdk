import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of value the parameter contains. We recommend the aws:ec2:image data type. */
export const DataType = {
  Text: "text",
  AwsEc2Image: "aws:ec2:image",
} as const;
export type DataType = (typeof DataType)[keyof typeof DataType] | (string & {});

export const dataTypeSchema: EnumSchema<DataType> = s.enumOf<DataType>(DataType);
