import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";

export type SsmParameterConfiguration = {
  /**
   * Specify the account that will own the Parameter in a given Region. During distribution, this
   * account must be specified in distribution settings as a target account for the Region.
   */
  amiAccountId?: string;
  /**
   * This is the name of the Parameter in the target Region or account. The image distribution
   * creates the Parameter if it doesn't already exist. Otherwise, it updates the parameter.
   */
  parameterName: string;
  /** The type of value the parameter contains. We recommend the aws:ec2:image data type. */
  dataType?: DataType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmParameterConfigurationSchema: Schema<SsmParameterConfiguration> =
  s.object<SsmParameterConfiguration>(
    {
      amiAccountId: s.optional(s.string()),
      parameterName: s.string(),
      dataType: s.optional(s.lazy(() => dataTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
