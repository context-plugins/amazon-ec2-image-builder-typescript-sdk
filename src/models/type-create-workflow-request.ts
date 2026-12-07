import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The image creation stage that this workflow applies to. Image Builder validates the workflow
 * document steps against the stage you specify.
 */
export const TypeCreateWorkflowRequest = {
  Build: "BUILD",
  Test: "TEST",
  Distribution: "DISTRIBUTION",
} as const;
export type TypeCreateWorkflowRequest =
  | (typeof TypeCreateWorkflowRequest)[keyof typeof TypeCreateWorkflowRequest]
  | (string & {});

export const typeCreateWorkflowRequestSchema: EnumSchema<TypeCreateWorkflowRequest> =
  s.enumOf<TypeCreateWorkflowRequest>(TypeCreateWorkflowRequest);
