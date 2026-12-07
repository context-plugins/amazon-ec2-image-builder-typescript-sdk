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
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  startImagePipelineExecutionRequestSchema,
  type StartImagePipelineExecutionRequest,
} from "../models/start-image-pipeline-execution-request.js";
import {
  startImagePipelineExecutionResponseSchema,
  type StartImagePipelineExecutionResponse,
} from "../models/start-image-pipeline-execution-response.js";
import type { Servers } from "../servers.js";

export class Startimagepipelineexecution {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Start Image Pipeline Execution
   *
   * @remarks
   * Manually triggers a pipeline to create an image. You can start a build this way whether the
   * pipeline is enabled or disabled. The response returns as soon as Image Builder creates the new
   * image resource and queues the build. Use the returned imageBuildVersionArn with GetImage to
   * track build progress.
   *
   * @returns Success
   *
   * @throws {@link Startimagepipelineexecution.StartImagePipelineExecutionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startImagePipelineExecution(
    request: Startimagepipelineexecution.StartImagePipelineExecutionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartImagePipelineExecutionResponse,
    Startimagepipelineexecution.StartImagePipelineExecutionError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/StartImagePipelineExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startImagePipelineExecutionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startImagePipelineExecutionResponseSchema },
        errorFactory: Startimagepipelineexecution.StartImagePipelineExecutionError,
      },
      options,
    );
  }
}

export namespace Startimagepipelineexecution {
  export type StartImagePipelineExecutionRequestParams = {
    body?: StartImagePipelineExecutionRequest;
  };

  export class StartImagePipelineExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartImagePipelineExecutionError> = [
      {
        on: 429,
        kind: "callRateLimitExceededException",
        decode: { kind: "json", schema: callRateLimitExceededExceptionSchema },
      },
      { on: 400, kind: "clientException", decode: { kind: "json", schema: clientExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }
}
