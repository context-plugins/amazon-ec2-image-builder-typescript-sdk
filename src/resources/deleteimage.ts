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
import { deleteImageResponseSchema, type DeleteImageResponse } from "../models/delete-image-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import type { Servers } from "../servers.js";

export class Deleteimage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Image
   *
   * @remarks
   * Deletes an Image Builder image resource. This does not delete any EC2 AMIs or ECR container
   * images that are created during the image build process. You must clean those up separately,
   * using the appropriate Amazon EC2 or Amazon ECR console actions, or API or CLI commands. The
   * request fails with ResourceDependencyException if the image is shared with other accounts, or
   * if other resources depend on it. It also fails while the image build is still running. Cancel
   * an in-progress build with CancelImageCreation before you delete the image. To deregister an EC2
   * Linux AMI, see Deregister your Linux AMI in the Amazon EC2 User Guide . To deregister an EC2
   * Windows AMI, see Deregister your Windows AMI in the Amazon EC2 Windows Guide . To delete a
   * container image from Amazon ECR, see Deleting an image in the Amazon ECR User Guide.
   *
   * @returns Success
   *
   * @throws {@link Deleteimage.DeleteImageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteImage(
    request: Deleteimage.DeleteImageRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteImageResponse, Deleteimage.DeleteImageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/DeleteImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "imageBuildVersionArn", value: request.imageBuildVersionArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteImageResponseSchema },
        errorFactory: Deleteimage.DeleteImageError,
      },
      options,
    );
  }
}

export namespace Deleteimage {
  export type DeleteImageRequest = {
    /** The Amazon Resource Name (ARN) of the Image Builder image resource to delete. */
    imageBuildVersionArn: string;
  };

  export class DeleteImageError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteImageError> = [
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
