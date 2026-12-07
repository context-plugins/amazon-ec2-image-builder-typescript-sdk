import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of workflow that Image Builder ran for the specified runtime instance of the workflow.
 */
export const TypeEc2ImageBuilderGetworkflowexecutionApi = {
  Build: "BUILD",
  Test: "TEST",
  Distribution: "DISTRIBUTION",
} as const;
export type TypeEc2ImageBuilderGetworkflowexecutionApi =
  | (typeof TypeEc2ImageBuilderGetworkflowexecutionApi)[keyof typeof TypeEc2ImageBuilderGetworkflowexecutionApi]
  | (string & {});

export const typeEc2ImageBuilderGetworkflowexecutionApiSchema: EnumSchema<TypeEc2ImageBuilderGetworkflowexecutionApi> =
  s.enumOf<TypeEc2ImageBuilderGetworkflowexecutionApi>(TypeEc2ImageBuilderGetworkflowexecutionApi);
