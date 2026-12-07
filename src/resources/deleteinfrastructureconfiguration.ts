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
  deleteInfrastructureConfigurationResponseSchema,
  type DeleteInfrastructureConfigurationResponse,
} from "../models/delete-infrastructure-configuration-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Deleteinfrastructureconfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Infrastructure Configuration
   *
   * @remarks
   * Deletes an infrastructure configuration. You can't delete a configuration that an image
   * pipeline still references. The request fails with ResourceDependencyException. Update or delete
   * the referencing pipelines first.
   *
   * @returns Success
   *
   * @throws {@link Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInfrastructureConfiguration(
    request: Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteInfrastructureConfigurationResponse,
    Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/DeleteInfrastructureConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "infrastructureConfigurationArn",
            value: request.infrastructureConfigurationArn,
            schema: s.string(),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteInfrastructureConfigurationResponseSchema },
        errorFactory: Deleteinfrastructureconfiguration.DeleteInfrastructureConfigurationError,
      },
      options,
    );
  }
}

export namespace Deleteinfrastructureconfiguration {
  export type DeleteInfrastructureConfigurationRequest = {
    /** The Amazon Resource Name (ARN) of the infrastructure configuration to delete. */
    infrastructureConfigurationArn: string;
  };

  export class DeleteInfrastructureConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInfrastructureConfigurationError> = [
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
