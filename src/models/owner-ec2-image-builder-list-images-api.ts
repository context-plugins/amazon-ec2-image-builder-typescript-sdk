import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters the list to images owned by you, by Amazon, or shared with you by other accounts. By
 * default, only your account's images are returned.
 */
export const OwnerEc2ImageBuilderListImagesApi = {
  Self: "Self",
  Shared: "Shared",
  Amazon: "Amazon",
  ThirdParty: "ThirdParty",
  AwsMarketplace: "AWSMarketplace",
} as const;
export type OwnerEc2ImageBuilderListImagesApi =
  | (typeof OwnerEc2ImageBuilderListImagesApi)[keyof typeof OwnerEc2ImageBuilderListImagesApi]
  | (string & {});

export const ownerEc2ImageBuilderListImagesApiSchema: EnumSchema<OwnerEc2ImageBuilderListImagesApi> =
  s.enumOf<OwnerEc2ImageBuilderListImagesApi>(OwnerEc2ImageBuilderListImagesApi);
