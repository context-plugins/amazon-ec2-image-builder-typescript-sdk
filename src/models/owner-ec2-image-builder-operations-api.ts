import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters results based on the workflow owner. By default, this request returns the workflows that
 * your account owns (Self). Specify Amazon to list the workflows that Image Builder manages. Image
 * Builder rejects the Shared and ThirdParty owner values for workflows, and AWSMarketplace returns
 * no results.
 */
export const OwnerEc2ImageBuilderOperationsApi = {
  Self: "Self",
  Shared: "Shared",
  Amazon: "Amazon",
  ThirdParty: "ThirdParty",
  AwsMarketplace: "AWSMarketplace",
} as const;
export type OwnerEc2ImageBuilderOperationsApi =
  | (typeof OwnerEc2ImageBuilderOperationsApi)[keyof typeof OwnerEc2ImageBuilderOperationsApi]
  | (string & {});

export const ownerEc2ImageBuilderOperationsApiSchema: EnumSchema<OwnerEc2ImageBuilderOperationsApi> =
  s.enumOf<OwnerEc2ImageBuilderOperationsApi>(OwnerEc2ImageBuilderOperationsApi);
