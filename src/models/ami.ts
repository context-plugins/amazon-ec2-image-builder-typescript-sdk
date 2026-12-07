import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageStateSchema, type ImageState } from "./image-state.js";

export type Ami = {
  /** The Amazon Web Services Region of the Amazon EC2 AMI. */
  region?: string;
  /** The AMI ID of the Amazon EC2 AMI. */
  image?: string;
  /** The name of the Amazon EC2 AMI. */
  name?: string;
  /** The description of the Amazon EC2 AMI. Minimum and maximum length are in characters. */
  description?: string;
  state?: ImageState;
  /** The account ID of the owner of the AMI. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiSchema: Schema<Ami> = s.object<Ami>(
  {
    region: s.optional(s.string()),
    image: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    state: s.optional(s.lazy(() => imageStateSchema)),
    accountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
