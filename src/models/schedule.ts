import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoDisablePolicySchema, type AutoDisablePolicy } from "./auto-disable-policy.js";
import {
  pipelineExecutionStartConditionSchema,
  type PipelineExecutionStartCondition,
} from "./pipeline-execution-start-condition.js";

export type Schedule = {
  /**
   * The expression determines how often EC2 Image Builder evaluates your
   * pipelineExecutionStartCondition. You can specify a cron expression, or a rate expression such
   * as rate(1 day). For information on how to format a cron expression in Image Builder, see Use
   * cron expressions in EC2 Image Builder.
   */
  scheduleExpression?: string;
  /**
   * The timezone that applies to the scheduling expression. Specify a value in IANA timezone
   * format, for example Etc/UTC or America/Los_Angeles. If not specified, this defaults to UTC.
   */
  timezone?: string;
  /**
   * The start condition configures when the pipeline should trigger a new image build, as follows.
   * If no value is set Image Builder defaults to EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE.
   * EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE (default) – When you use semantic version
   * filters on the base image or components in your image recipe, EC2 Image Builder builds a new
   * image only when there are new versions of the base image or components in your recipe that
   * match the filter. For semantic version syntax, see CreateComponent. EXPRESSION_MATCH_ONLY –
   * This condition builds a new image every t
   */
  pipelineExecutionStartCondition?: PipelineExecutionStartCondition;
  autoDisablePolicy?: AutoDisablePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>(
  {
    scheduleExpression: s.optional(s.string()),
    timezone: s.optional(s.string()),
    pipelineExecutionStartCondition: s.optional(s.lazy(() => pipelineExecutionStartConditionSchema)),
    autoDisablePolicy: s.optional(s.lazy(() => autoDisablePolicySchema)),
  },
  { additionalProperties: s.json() },
);
