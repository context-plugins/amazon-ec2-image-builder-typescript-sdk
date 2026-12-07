import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentParameterDetailSchema,
  type ComponentParameterDetail,
} from "./component-parameter-detail.js";
import { componentStateSchema, type ComponentState } from "./component-state.js";
import { platformSchema, type Platform } from "./platform.js";
import { productCodeListItemSchema, type ProductCodeListItem } from "./product-code-list-item.js";
import { typeSchema, type Type } from "./type.js";

export type Component = {
  /** The Amazon Resource Name (ARN) of the component. */
  arn?: string;
  /** The name of the component. */
  name?: string;
  /** The version of the component. */
  version?: string;
  /** The description of the component. */
  description?: string;
  /**
   * Describes what change has been made in this version of the component, or what makes this
   * version different from other versions of the component.
   */
  changeDescription?: string;
  /**
   * The component type specifies whether Image Builder uses the component to build the image or
   * only to test it.
   */
  type?: Type;
  /** The operating system platform of the component. */
  platform?: Platform;
  /**
   * The operating system (OS) version supported by the component. If the OS information is
   * available, Image Builder performs a prefix match against the base image OS version during image
   * recipe creation.
   */
  supportedOsVersions?: string[];
  state?: ComponentState;
  /**
   * Contains parameter details for each of the parameters that the component document defined for
   * the component.
   */
  parameters?: ComponentParameterDetail[];
  /**
   * The owner of the component. The value is your account ID for components that you own, the
   * sharing account's ID for shared components, or Amazon, ThirdParty, or AWSMarketplace.
   */
  owner?: string;
  /** Component data contains the YAML document content for the component. */
  data?: string;
  /**
   * The KMS key identifier used to encrypt the component. This can be either the Key ARN or the
   * Alias ARN. For more information, see Key identifiers (KeyId) in the Key Management Service
   * Developer Guide.
   */
  kmsKeyId?: string;
  /**
   * Indicates whether the component data is encrypted at rest. Image Builder encrypts all component
   * data at rest, so this value is always true. This field is retained for backward compatibility.
   */
  encrypted?: boolean;
  /** The date that Image Builder created the component. */
  dateCreated?: string;
  /** The tags that apply to the component. */
  tags?: Record<string, string>;
  /**
   * Contains the name of the publisher if this is a third-party component. Otherwise, this property
   * is empty.
   */
  publisher?: string;
  /**
   * Indicates whether component source is hidden from view in the console, and from component
   * detail results for API, CLI, or SDK operations.
   */
  obfuscate?: boolean;
  /**
   * Contains product codes that are used for billing purposes for Amazon Web Services Marketplace
   * components.
   */
  productCodes?: ProductCodeListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentSchema: Schema<Component> = s.object<Component>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    description: s.optional(s.string()),
    changeDescription: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSchema)),
    platform: s.optional(s.lazy(() => platformSchema)),
    supportedOsVersions: s.optional(s.array(s.string())),
    state: s.optional(s.lazy(() => componentStateSchema)),
    parameters: s.optional(s.array(s.lazy(() => componentParameterDetailSchema))),
    owner: s.optional(s.string()),
    data: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    encrypted: s.optional(s.boolean()),
    dateCreated: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    publisher: s.optional(s.string()),
    obfuscate: s.optional(s.boolean()),
    productCodes: s.optional(s.array(s.lazy(() => productCodeListItemSchema))),
  },
  { additionalProperties: s.json() },
);
