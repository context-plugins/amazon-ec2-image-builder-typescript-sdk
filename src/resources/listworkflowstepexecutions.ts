import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  callRateLimitExceededExceptionSchema,
  type CallRateLimitExceededException,
} from "../models/call-rate-limit-exceeded-exception.js";
import { clientExceptionSchema, type ClientException } from "../models/client-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  listWorkflowStepExecutionsRequestSchema,
  type ListWorkflowStepExecutionsRequest,
} from "../models/list-workflow-step-executions-request.js";
import {
  listWorkflowStepExecutionsResponseSchema,
  type ListWorkflowStepExecutionsResponse,
} from "../models/list-workflow-step-executions-response.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Listworkflowstepexecutions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Workflow Step Executions
   *
   * @remarks
   * Returns runtime data for each step in a runtime instance of the workflow that you specify in
   * the request.
   *
   * @returns Success
   *
   * @throws {@link Listworkflowstepexecutions.ListWorkflowStepExecutionsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkflowStepExecutions(
    request: Listworkflowstepexecutions.ListWorkflowStepExecutionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListWorkflowStepExecutionsResponse,
    Listworkflowstepexecutions.ListWorkflowStepExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListWorkflowStepExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listWorkflowStepExecutionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listWorkflowStepExecutionsResponseSchema },
        errorFactory: Listworkflowstepexecutions.ListWorkflowStepExecutionsError,
      },
      options,
    );
  }
}

export namespace Listworkflowstepexecutions {
  export type ListWorkflowStepExecutionsRequestParams = {
    body?: ListWorkflowStepExecutionsRequest;
  };

  export class ListWorkflowStepExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkflowStepExecutionsError> = [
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
