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
  listImageScanFindingAggregationsRequestSchema,
  type ListImageScanFindingAggregationsRequest,
} from "../models/list-image-scan-finding-aggregations-request.js";
import {
  listImageScanFindingAggregationsResponseSchema,
  type ListImageScanFindingAggregationsResponse,
} from "../models/list-image-scan-finding-aggregations-response.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Listimagescanfindingaggregations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Image Scan Finding Aggregations
   *
   * @remarks
   * Returns a list of image scan aggregations for your account. You can filter by the type of key
   * that Image Builder uses to group results. For example, if you want to get a list of findings by
   * severity level for one of your pipelines, you might specify your pipeline with the
   * imagePipelineArn filter. If you don't specify a filter, Image Builder returns an aggregation
   * for your account. To streamline results, you can use the following filters in your request:
   * imageBuildVersionArn imagePipelineArn vulnerabilityId
   *
   * @returns Success
   *
   * @throws {@link Listimagescanfindingaggregations.ListImageScanFindingAggregationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listImageScanFindingAggregations(
    request: Listimagescanfindingaggregations.ListImageScanFindingAggregationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListImageScanFindingAggregationsResponse,
    Listimagescanfindingaggregations.ListImageScanFindingAggregationsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListImageScanFindingAggregations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listImageScanFindingAggregationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listImageScanFindingAggregationsResponseSchema },
        errorFactory: Listimagescanfindingaggregations.ListImageScanFindingAggregationsError,
      },
      options,
    );
  }
}

export namespace Listimagescanfindingaggregations {
  export type ListImageScanFindingAggregationsRequestParams = {
    body?: ListImageScanFindingAggregationsRequest;
  };

  export class ListImageScanFindingAggregationsError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListImageScanFindingAggregationsError> = [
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
