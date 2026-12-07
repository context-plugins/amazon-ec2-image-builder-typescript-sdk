import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentFailureContext = {
  /** The Amazon Resource Name (ARN) of the component build version that failed. */
  componentArn?: string;
  /**
   * The name of the phase in the component document where the failure occurred, such as build,
   * validate, or test.
   */
  phaseName?: string;
  /** The name of the step in the component document that failed. */
  stepName?: string;
  /** The action that the failed step runs, for example ExecuteBash. */
  action?: string;
  /**
   * The error message from the step that failed. Image Builder truncates messages that are longer
   * than 1024 characters. The component log in Amazon CloudWatch Logs contains the full output.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentFailureContextSchema: Schema<ComponentFailureContext> =
  s.object<ComponentFailureContext>(
    {
      componentArn: s.optional(s.string()),
      phaseName: s.optional(s.string()),
      stepName: s.optional(s.string()),
      action: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
