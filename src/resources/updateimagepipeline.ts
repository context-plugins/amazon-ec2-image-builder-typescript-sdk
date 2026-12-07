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
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  updateImagePipelineRequestSchema,
  type UpdateImagePipelineRequest,
} from "../models/update-image-pipeline-request.js";
import {
  updateImagePipelineResponseSchema,
  type UpdateImagePipelineResponse,
} from "../models/update-image-pipeline-response.js";
import type { Servers } from "../servers.js";

export class Updateimagepipeline {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Update Image Pipeline
   *
   * @remarks
   * Updates an image pipeline. Use image pipelines to automate the creation and distribution of
   * images. You must specify exactly one recipe for your image, using either a containerRecipeArn
   * or an imageRecipeArn. The recipe must be the same type, image or container, as the pipeline's
   * current recipe. UpdateImagePipeline does not support selective updates. The request replaces
   * the pipeline's entire configuration, so include every setting that you want to keep. Any
   * optional property that you omit is removed or reset to its default.
   *
   * @returns Success
   *
   * @throws {@link Updateimagepipeline.UpdateImagePipelineError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateImagePipeline(
    request: Updateimagepipeline.UpdateImagePipelineRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateImagePipelineResponse, Updateimagepipeline.UpdateImagePipelineError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/UpdateImagePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateImagePipelineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateImagePipelineResponseSchema },
        errorFactory: Updateimagepipeline.UpdateImagePipelineError,
      },
      options,
    );
  }
}

export namespace Updateimagepipeline {
  export type UpdateImagePipelineRequestParams = {
    body?: UpdateImagePipelineRequest;
  };

  export class UpdateImagePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateImagePipelineError> = [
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
