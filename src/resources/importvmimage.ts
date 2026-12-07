import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { clientExceptionSchema, type ClientException } from "../models/client-exception.js";
import { importVmImageRequestSchema, type ImportVmImageRequest } from "../models/import-vm-image-request.js";
import {
  importVmImageResponseSchema,
  type ImportVmImageResponse,
} from "../models/import-vm-image-response.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Importvmimage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Import Vm Image
   *
   * @remarks
   * Creates an Image Builder image resource from an Amazon EC2 VM import task. The response returns
   * as soon as Image Builder creates the image resource in the PENDING state. Image Builder then
   * monitors the import task asynchronously. When the task completes, Image Builder records the AMI
   * that it produced as the new image's output resource and marks the image AVAILABLE. You can then
   * use the imported image as the base image for your recipes. To create the VM import task, use
   * the Amazon EC2 API ImportImage operation, or the import-image CLI command.
   *
   * @returns Success
   *
   * @throws {@link Importvmimage.ImportVmImageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  importVmImage(
    request: Importvmimage.ImportVmImageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ImportVmImageResponse, Importvmimage.ImportVmImageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ImportVmImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importVmImageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: importVmImageResponseSchema },
        errorFactory: Importvmimage.ImportVmImageError,
      },
      options,
    );
  }
}

export namespace Importvmimage {
  export type ImportVmImageRequestParams = {
    body?: ImportVmImageRequest;
  };

  export class ImportVmImageError extends ApiError {
    declare readonly payload:
      | Declared<"clientException", ClientException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportVmImageError> = [
      { on: 400, kind: "clientException", decode: { kind: "json", schema: clientExceptionSchema } },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }
}
