import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductCodeListItem = {
  /**
   * For Amazon Web Services Marketplace components, this contains the product code ID that can be
   * stamped onto an EC2 AMI to ensure that components are billed correctly. If this property is
   * empty, it might mean that the component is not published.
   */
  productCodeId: string;
  /**
   * The owner of the product code that's billed. If this property is empty, it might mean that the
   * component is not published.
   *
   * @default "marketplace"
   */
  productCodeType?: "marketplace";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productCodeListItemSchema: Schema<ProductCodeListItem> = s.object<ProductCodeListItem>(
  {
    productCodeId: s.string(),
    productCodeType: s.defaulted(s.literal("marketplace"), "marketplace"),
  },
  { additionalProperties: s.json() },
);
