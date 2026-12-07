import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  platformEc2ImageBuilderImportcomponentApiSchema,
  type PlatformEc2ImageBuilderImportcomponentApi,
} from "./platform-ec2-image-builder-importcomponent-api.js";
import { productCodeListItemSchema, type ProductCodeListItem } from "./product-code-list-item.js";
import {
  statusEc2ImageBuilderListComponentsApiSchema,
  type StatusEc2ImageBuilderListComponentsApi,
} from "./status-ec2-image-builder-list-components-api.js";
import {
  typeEc2ImageBuilderListComponentsApiSchema,
  type TypeEc2ImageBuilderListComponentsApi,
} from "./type-ec2-image-builder-list-components-api.js";

export type ComponentVersion = {
  /**
   * The Amazon Resource Name (ARN) of the component. Semantic versioning is included in each
   * object's Amazon Resource Name (ARN), at the level that applies to that object as follows:
   * Versionless ARNs and Name ARNs do not include specific values in any of the nodes. The nodes
   * are either left off entirely, or they are specified as wildcards, for example: x.x.x. Version
   * ARNs have only the first three nodes: .. Build version ARNs have all four nodes, and point to a
   * specific build for a specific version of an object.
   */
  arn?: string;
  /** The name of the component. */
  name?: string;
  /**
   * The semantic version of the component. The semantic version has four nodes: ../. You can assign
   * values for the first three, and can filter on all of them. Assignment: For the first three
   * nodes, you can assign any positive integer value, including zero. The upper limit is 2^30-1, or
   * 1073741823, for each node. Image Builder automatically assigns the build number to the fourth
   * node. Patterns: You can use any numeric pattern that adheres to the assignment requirements for
   * the nodes that you can assign. For example, you might choose a software version pattern, such
   * as 1.0.0, or a date, such as 2021
   */
  version?: string;
  /** The description of the component. */
  description?: string;
  /** The platform of the component. */
  platform?: PlatformEc2ImageBuilderImportcomponentApi;
  /**
   * The operating system (OS) version supported by the component. If OS information is available,
   * Image Builder performs a prefix match against the base image OS version during image recipe
   * creation.
   */
  supportedOsVersions?: string[];
  /**
   * The type of the component denotes whether the component is used to build the image or only to
   * test it.
   */
  type?: TypeEc2ImageBuilderListComponentsApi;
  /**
   * The owner of the component. The value is your account ID for components that you own, the
   * sharing account's ID for shared components, or Amazon, ThirdParty, or AWSMarketplace.
   */
  owner?: string;
  /** The date that the component was created. */
  dateCreated?: string;
  /** Describes the current status of the component version. */
  status?: StatusEc2ImageBuilderListComponentsApi;
  /**
   * Contains product codes that are used for billing purposes for Amazon Web Services Marketplace
   * components.
   */
  productCodes?: ProductCodeListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentVersionSchema: Schema<ComponentVersion> = s.object<ComponentVersion>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    description: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformEc2ImageBuilderImportcomponentApiSchema)),
    supportedOsVersions: s.optional(s.array(s.string())),
    type: s.optional(s.lazy(() => typeEc2ImageBuilderListComponentsApiSchema)),
    owner: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusEc2ImageBuilderListComponentsApiSchema)),
    productCodes: s.optional(s.array(s.lazy(() => productCodeListItemSchema))),
  },
  { additionalProperties: s.json() },
);
