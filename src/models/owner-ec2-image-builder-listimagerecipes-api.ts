import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can specify the recipe owner to filter results by that owner. By default, this request will
 * only show image recipes owned by your account. To filter by a different owner, specify one of the
 * Valid Values that are listed for this parameter.
 */
export const OwnerEc2ImageBuilderListimagerecipesApi = {
  Self: "Self",
  Shared: "Shared",
  Amazon: "Amazon",
  ThirdParty: "ThirdParty",
  AwsMarketplace: "AWSMarketplace",
} as const;
export type OwnerEc2ImageBuilderListimagerecipesApi =
  | (typeof OwnerEc2ImageBuilderListimagerecipesApi)[keyof typeof OwnerEc2ImageBuilderListimagerecipesApi]
  | (string & {});

export const ownerEc2ImageBuilderListimagerecipesApiSchema: EnumSchema<OwnerEc2ImageBuilderListimagerecipesApi> =
  s.enumOf<OwnerEc2ImageBuilderListimagerecipesApi>(OwnerEc2ImageBuilderListimagerecipesApi);
