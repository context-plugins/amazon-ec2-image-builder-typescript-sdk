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
import {
  cancelImageCreationRequestSchema,
  type CancelImageCreationRequest,
} from "../models/cancel-image-creation-request.js";
import {
  cancelImageCreationResponseSchema,
  type CancelImageCreationResponse,
} from "../models/cancel-image-creation-response.js";
import { clientExceptionSchema, type ClientException } from "../models/client-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Cancelimagecreation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Image Creation
   *
   * @remarks
   * Cancels the creation of an image. This operation can only be used on images in a non-terminal
   * state. Cancellation is asynchronous: the request returns immediately, then Image Builder stops
   * the running build and moves the image to the CANCELLED state. Output resources that the build
   * already created, such as AMIs and snapshots, aren't removed.
   *
   * @returns Success
   *
   * @throws {@link Cancelimagecreation.CancelImageCreationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelImageCreation(
    request: Cancelimagecreation.CancelImageCreationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CancelImageCreationResponse, Cancelimagecreation.CancelImageCreationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/CancelImageCreation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cancelImageCreationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelImageCreationResponseSchema },
        errorFactory: Cancelimagecreation.CancelImageCreationError,
      },
      options,
    );
  }
}

export namespace Cancelimagecreation {
  export type CancelImageCreationRequestParams = {
    body?: CancelImageCreationRequest;
  };

  export class CancelImageCreationError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelImageCreationError> = [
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
