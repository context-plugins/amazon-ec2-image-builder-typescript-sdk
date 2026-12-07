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
  putImageRecipePolicyRequestSchema,
  type PutImageRecipePolicyRequest,
} from "../models/put-image-recipe-policy-request.js";
import {
  putImageRecipePolicyResponseSchema,
  type PutImageRecipePolicyResponse,
} from "../models/put-image-recipe-policy-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Putimagerecipepolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Put Image Recipe Policy
   *
   * @remarks
   * Applies a policy to an image recipe. The preferred way to share resources is with the RAM API
   * CreateResourceShare. If you use the PutImageRecipePolicy operation instead, you must also call
   * the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the
   * principals that it's shared with.
   *
   * @returns Success
   *
   * @throws {@link Putimagerecipepolicy.PutImageRecipePolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putImageRecipePolicy(
    request: Putimagerecipepolicy.PutImageRecipePolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<PutImageRecipePolicyResponse, Putimagerecipepolicy.PutImageRecipePolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/PutImageRecipePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putImageRecipePolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putImageRecipePolicyResponseSchema },
        errorFactory: Putimagerecipepolicy.PutImageRecipePolicyError,
      },
      options,
    );
  }
}

export namespace Putimagerecipepolicy {
  export type PutImageRecipePolicyRequestParams = {
    body?: PutImageRecipePolicyRequest;
  };

  export class PutImageRecipePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutImageRecipePolicyError> = [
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
