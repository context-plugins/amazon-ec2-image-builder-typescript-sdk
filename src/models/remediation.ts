import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationRecommendationSchema,
  type RemediationRecommendation,
} from "./remediation-recommendation.js";

export type Remediation = {
  recommendation?: RemediationRecommendation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationSchema: Schema<Remediation> = s.object<Remediation>(
  {
    recommendation: s.optional(s.lazy(() => remediationRecommendationSchema)),
  },
  { additionalProperties: s.json() },
);
