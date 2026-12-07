import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take if the workflow fails. With CONTINUE, a failed workflow is logged and image
 * creation proceeds to the next workflow. If you don't set a value, the image build fails when the
 * workflow fails. You can only set this property for test workflows.
 */
export const OnFailure = {
  Continue: "CONTINUE",
  Abort: "ABORT",
} as const;
export type OnFailure = (typeof OnFailure)[keyof typeof OnFailure] | (string & {});

export const onFailureSchema: EnumSchema<OnFailure> = s.enumOf<OnFailure>(OnFailure);
