import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters results based on the type of owner for the component. By default, this request returns a
 * list of components that your account owns. To see results for other types of owners, you can
 * specify components that Amazon manages, components from the Amazon Web Services Marketplace,
 * third party components, or components that other accounts have shared with you.
 */
export const Owner = {
  Self: "Self",
  Shared: "Shared",
  Amazon: "Amazon",
  ThirdParty: "ThirdParty",
  AwsMarketplace: "AWSMarketplace",
} as const;
export type Owner = (typeof Owner)[keyof typeof Owner] | (string & {});

export const ownerSchema: EnumSchema<Owner> = s.enumOf<Owner>(Owner);
