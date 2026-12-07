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
import {
  createDistributionConfigurationRequestSchema,
  type CreateDistributionConfigurationRequest,
} from "../models/create-distribution-configuration-request.js";
import {
  createDistributionConfigurationResponseSchema,
  type CreateDistributionConfigurationResponse,
} from "../models/create-distribution-configuration-response.js";
import {
  dryRunOperationExceptionSchema,
  type DryRunOperationException,
} from "../models/dry-run-operation-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Createdistributionconfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Distribution Configuration
   *
   * @remarks
   * Creates a new distribution configuration. Distribution configurations define and configure the
   * outputs for your images, including the target Regions, accounts, and settings for each Region.
   *
   * @returns Success
   *
   * @throws {@link Createdistributionconfiguration.CreateDistributionConfigurationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDistributionConfiguration(
    request: Createdistributionconfiguration.CreateDistributionConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateDistributionConfigurationResponse,
    Createdistributionconfiguration.CreateDistributionConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/CreateDistributionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createDistributionConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDistributionConfigurationResponseSchema },
        errorFactory: Createdistributionconfiguration.CreateDistributionConfigurationError,
      },
      options,
    );
  }
}

export namespace Createdistributionconfiguration {
  export type CreateDistributionConfigurationRequestParams = {
    body?: CreateDistributionConfigurationRequest;
  };

  export class CreateDistributionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"dryRunOperationException", DryRunOperationException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDistributionConfigurationError> = [
      {
        on: 429,
        kind: "callRateLimitExceededException",
        decode: { kind: "json", schema: callRateLimitExceededExceptionSchema },
      },
      { on: 400, kind: "clientException", decode: { kind: "json", schema: clientExceptionSchema } },
      {
        on: 412,
        kind: "dryRunOperationException",
        decode: { kind: "json", schema: dryRunOperationExceptionSchema },
      },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }
}
