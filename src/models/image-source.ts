import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The origin of the base image that Image Builder used to build this image. */
export const ImageSource = {
  AmazonManaged: "AMAZON_MANAGED",
  AwsMarketplace: "AWS_MARKETPLACE",
  Imported: "IMPORTED",
  Custom: "CUSTOM",
} as const;
export type ImageSource = (typeof ImageSource)[keyof typeof ImageSource] | (string & {});

export const imageSourceSchema: EnumSchema<ImageSource> = s.enumOf<ImageSource>(ImageSource);
