import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image creation stage that the workflow applies to. */
export const TypeWorkflow = {
  Build: "BUILD",
  Test: "TEST",
  Distribution: "DISTRIBUTION",
} as const;
export type TypeWorkflow = (typeof TypeWorkflow)[keyof typeof TypeWorkflow] | (string & {});

export const typeWorkflowSchema: EnumSchema<TypeWorkflow> = s.enumOf<TypeWorkflow>(TypeWorkflow);
