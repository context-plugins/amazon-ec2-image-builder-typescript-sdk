import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Returns container recipes belonging to the specified owner, that have been shared with you. You
 * can omit this field to return container recipes belonging to your account. For container recipes,
 * the valid owner values are Self, Shared, and Amazon.
 */
export const OwnerEc2ImageBuilderListcontainerrecipesApi = {
  Self: "Self",
  Shared: "Shared",
  Amazon: "Amazon",
  ThirdParty: "ThirdParty",
  AwsMarketplace: "AWSMarketplace",
} as const;
export type OwnerEc2ImageBuilderListcontainerrecipesApi =
  | (typeof OwnerEc2ImageBuilderListcontainerrecipesApi)[keyof typeof OwnerEc2ImageBuilderListcontainerrecipesApi]
  | (string & {});

export const ownerEc2ImageBuilderListcontainerrecipesApiSchema: EnumSchema<OwnerEc2ImageBuilderListcontainerrecipesApi> =
  s.enumOf<OwnerEc2ImageBuilderListcontainerrecipesApi>(OwnerEc2ImageBuilderListcontainerrecipesApi);
