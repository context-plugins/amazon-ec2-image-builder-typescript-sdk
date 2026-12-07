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
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getContainerRecipePolicyResponseSchema,
  type GetContainerRecipePolicyResponse,
} from "../models/get-container-recipe-policy-response.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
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

export class Getcontainerrecipepolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Container Recipe Policy
   *
   * @remarks
   * Retrieves the policy for a container recipe.
   *
   * @returns Success
   *
   * @throws {@link Getcontainerrecipepolicy.GetContainerRecipePolicyError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerRecipePolicy(
    request: Getcontainerrecipepolicy.GetContainerRecipePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetContainerRecipePolicyResponse, Getcontainerrecipepolicy.GetContainerRecipePolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/GetContainerRecipePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "containerRecipeArn", value: request.containerRecipeArn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getContainerRecipePolicyResponseSchema },
        errorFactory: Getcontainerrecipepolicy.GetContainerRecipePolicyError,
      },
      options,
    );
  }
}

export namespace Getcontainerrecipepolicy {
  export type GetContainerRecipePolicyRequest = {
    /** The Amazon Resource Name (ARN) of the container recipe for the policy being requested. */
    containerRecipeArn: string;
  };

  export class GetContainerRecipePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerRecipePolicyError> = [
      {
        on: 429,
        kind: "callRateLimitExceededException",
        decode: { kind: "json", schema: callRateLimitExceededExceptionSchema },
      },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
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
