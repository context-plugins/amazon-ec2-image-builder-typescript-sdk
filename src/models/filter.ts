import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  /** The name of the filter. Filter names are case-sensitive. */
  name?: string;
  /**
   * The filter values. Filter values are case-sensitive. The name filter can use a wildcard: web*
   * matches names that begin with web, and *web* matches names that contain web. The wildcard isn't
   * supported in other positions or in other filters.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
