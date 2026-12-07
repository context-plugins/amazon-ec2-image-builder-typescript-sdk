import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Container = {
  /**
   * Containers and container images are Region-specific. This is the Region context for the
   * container.
   */
  region?: string;
  /** A list of URIs for containers created in the context Region. */
  imageUris?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerSchema: Schema<Container> = s.object<Container>(
  {
    region: s.optional(s.string()),
    imageUris: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
