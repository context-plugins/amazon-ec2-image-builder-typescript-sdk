import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates what type of workflow that Image Builder ran for this runtime instance of the workflow.
 */
export const TypeEc2ImageBuilderListworkflowexecutionsApi = {
  Build: "BUILD",
  Test: "TEST",
  Distribution: "DISTRIBUTION",
} as const;
export type TypeEc2ImageBuilderListworkflowexecutionsApi =
  | (typeof TypeEc2ImageBuilderListworkflowexecutionsApi)[keyof typeof TypeEc2ImageBuilderListworkflowexecutionsApi]
  | (string & {});

export const typeEc2ImageBuilderListworkflowexecutionsApiSchema: EnumSchema<TypeEc2ImageBuilderListworkflowexecutionsApi> =
  s.enumOf<TypeEc2ImageBuilderListworkflowexecutionsApi>(TypeEc2ImageBuilderListworkflowexecutionsApi);
