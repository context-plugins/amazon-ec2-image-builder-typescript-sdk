import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  callRateLimitExceededExceptionSchema,
  type CallRateLimitExceededException,
} from "../models/call-rate-limit-exceeded-exception.js";
import { clientExceptionSchema, type ClientException } from "../models/client-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getWorkflowStepExecutionResponseSchema,
  type GetWorkflowStepExecutionResponse,
} from "../models/get-workflow-step-execution-response.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Getworkflowstepexecution {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Workflow Step Execution
   *
   * @remarks
   * Retrieves runtime information for a specific runtime instance of the workflow step.
   *
   * @returns Success
   *
   * @throws {@link Getworkflowstepexecution.GetWorkflowStepExecutionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorkflowStepExecution(
    request: Getworkflowstepexecution.GetWorkflowStepExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkflowStepExecutionResponse, Getworkflowstepexecution.GetWorkflowStepExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/GetWorkflowStepExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "stepExecutionId", value: request.stepExecutionId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkflowStepExecutionResponseSchema },
        errorFactory: Getworkflowstepexecution.GetWorkflowStepExecutionError,
      },
      options,
    );
  }
}

export namespace Getworkflowstepexecution {
  export type GetWorkflowStepExecutionRequest = {
    /**
     * The unique identifier for the runtime instance of the workflow step that you want to get
     * runtime details for. To get the identifiers for the steps that ran in a workflow, call
     * ListWorkflowStepExecutions.
     */
    stepExecutionId: string;
  };

  export class GetWorkflowStepExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkflowStepExecutionError> = [
      {
        on: 429,
        kind: "callRateLimitExceededException",
        decode: { kind: "json", schema: callRateLimitExceededExceptionSchema },
      },
      { on: 400, kind: "clientException", decode: { kind: "json", schema: clientExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }
}
