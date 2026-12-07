import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentStateSchema, type ComponentState } from "./component-state.js";
import { platformSchema, type Platform } from "./platform.js";
import { typeSchema, type Type } from "./type.js";

export type ComponentSummary = {
  /** The Amazon Resource Name (ARN) of the component. */
  arn?: string;
  /** The name of the component. */
  name?: string;
  /** The version of the component. */
  version?: string;
  /** The operating system platform of the component. */
  platform?: Platform;
  /**
   * The operating system (OS) version that the component supports. If the OS information is
   * available, Image Builder performs a prefix match against the base image OS version during image
   * recipe creation.
   */
  supportedOsVersions?: string[];
  state?: ComponentState;
  /**
   * The component type specifies whether Image Builder uses the component to build the image or
   * only to test it.
   */
  type?: Type;
  /**
   * The owner of the component. The value is your account ID for components that you own, the
   * sharing account's ID for shared components, or Amazon, ThirdParty, or AWSMarketplace.
   */
  owner?: string;
  /** The description of the component. */
  description?: string;
  /** The change description for this version of the component. */
  changeDescription?: string;
  /** The date that Image Builder created this version of the component. */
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentSummarySchema: Schema<ComponentSummary> = s.object<ComponentSummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformSchema)),
    supportedOsVersions: s.optional(s.array(s.string())),
    state: s.optional(s.lazy(() => componentStateSchema)),
    type: s.optional(s.lazy(() => typeSchema)),
    owner: s.optional(s.string()),
    description: s.optional(s.string()),
    changeDescription: s.optional(s.string()),
    dateCreated: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    publisher: s.optional(s.string()),
    obfuscate: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
