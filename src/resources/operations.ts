import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  callRateLimitExceededExceptionSchema,
  type CallRateLimitExceededException,
} from "../models/call-rate-limit-exceeded-exception.js";
import {
  cancelLifecycleExecutionRequestSchema,
  type CancelLifecycleExecutionRequest,
} from "../models/cancel-lifecycle-execution-request.js";
import {
  cancelLifecycleExecutionResponseSchema,
  type CancelLifecycleExecutionResponse,
} from "../models/cancel-lifecycle-execution-response.js";
import { clientExceptionSchema, type ClientException } from "../models/client-exception.js";
import {
  createLifecyclePolicyRequestSchema,
  type CreateLifecyclePolicyRequest,
} from "../models/create-lifecycle-policy-request.js";
import {
  createLifecyclePolicyResponseSchema,
  type CreateLifecyclePolicyResponse,
} from "../models/create-lifecycle-policy-response.js";
import {
  createWorkflowRequestSchema,
  type CreateWorkflowRequest,
} from "../models/create-workflow-request.js";
import {
  createWorkflowResponseSchema,
  type CreateWorkflowResponse,
} from "../models/create-workflow-response.js";
import {
  deleteLifecyclePolicyResponseSchema,
  type DeleteLifecyclePolicyResponse,
} from "../models/delete-lifecycle-policy-response.js";
import {
  deleteWorkflowResponseSchema,
  type DeleteWorkflowResponse,
} from "../models/delete-workflow-response.js";
import {
  distributeImageRequestSchema,
  type DistributeImageRequest,
} from "../models/distribute-image-request.js";
import {
  distributeImageResponseSchema,
  type DistributeImageResponse,
} from "../models/distribute-image-response.js";
import {
  dryRunOperationExceptionSchema,
  type DryRunOperationException,
} from "../models/dry-run-operation-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getLifecycleExecutionResponseSchema,
  type GetLifecycleExecutionResponse,
} from "../models/get-lifecycle-execution-response.js";
import {
  getLifecyclePolicyResponseSchema,
  type GetLifecyclePolicyResponse,
} from "../models/get-lifecycle-policy-response.js";
import {
  getMarketplaceResourceRequestSchema,
  type GetMarketplaceResourceRequest,
} from "../models/get-marketplace-resource-request.js";
import {
  getMarketplaceResourceResponseSchema,
  type GetMarketplaceResourceResponse,
} from "../models/get-marketplace-resource-response.js";
import { getWorkflowResponseSchema, type GetWorkflowResponse } from "../models/get-workflow-response.js";
import {
  importDiskImageRequestSchema,
  type ImportDiskImageRequest,
} from "../models/import-disk-image-request.js";
import {
  importDiskImageResponseSchema,
  type ImportDiskImageResponse,
} from "../models/import-disk-image-response.js";
import {
  listLifecycleExecutionResourcesRequestSchema,
  type ListLifecycleExecutionResourcesRequest,
} from "../models/list-lifecycle-execution-resources-request.js";
import {
  listLifecycleExecutionResourcesResponseSchema,
  type ListLifecycleExecutionResourcesResponse,
} from "../models/list-lifecycle-execution-resources-response.js";
import {
  listLifecycleExecutionsRequestSchema,
  type ListLifecycleExecutionsRequest,
} from "../models/list-lifecycle-executions-request.js";
import {
  listLifecycleExecutionsResponseSchema,
  type ListLifecycleExecutionsResponse,
} from "../models/list-lifecycle-executions-response.js";
import {
  listLifecyclePoliciesRequestSchema,
  type ListLifecyclePoliciesRequest,
} from "../models/list-lifecycle-policies-request.js";
import {
  listLifecyclePoliciesResponseSchema,
  type ListLifecyclePoliciesResponse,
} from "../models/list-lifecycle-policies-response.js";
import {
  listWaitingWorkflowStepsRequestSchema,
  type ListWaitingWorkflowStepsRequest,
} from "../models/list-waiting-workflow-steps-request.js";
import {
  listWaitingWorkflowStepsResponseSchema,
  type ListWaitingWorkflowStepsResponse,
} from "../models/list-waiting-workflow-steps-response.js";
import {
  listWorkflowBuildVersionsRequestSchema,
  type ListWorkflowBuildVersionsRequest,
} from "../models/list-workflow-build-versions-request.js";
import {
  listWorkflowBuildVersionsResponseSchema,
  type ListWorkflowBuildVersionsResponse,
} from "../models/list-workflow-build-versions-response.js";
import { listWorkflowsRequestSchema, type ListWorkflowsRequest } from "../models/list-workflows-request.js";
import {
  listWorkflowsResponseSchema,
  type ListWorkflowsResponse,
} from "../models/list-workflows-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { retryImageRequestSchema, type RetryImageRequest } from "../models/retry-image-request.js";
import { retryImageResponseSchema, type RetryImageResponse } from "../models/retry-image-response.js";
import {
  sendWorkflowStepActionRequestSchema,
  type SendWorkflowStepActionRequest,
} from "../models/send-workflow-step-action-request.js";
import {
  sendWorkflowStepActionResponseSchema,
  type SendWorkflowStepActionResponse,
} from "../models/send-workflow-step-action-response.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  startResourceStateUpdateRequestSchema,
  type StartResourceStateUpdateRequest,
} from "../models/start-resource-state-update-request.js";
import {
  startResourceStateUpdateResponseSchema,
  type StartResourceStateUpdateResponse,
} from "../models/start-resource-state-update-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateLifecyclePolicyRequestSchema,
  type UpdateLifecyclePolicyRequest,
} from "../models/update-lifecycle-policy-request.js";
import {
  updateLifecyclePolicyResponseSchema,
  type UpdateLifecyclePolicyResponse,
} from "../models/update-lifecycle-policy-response.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Lifecycle Execution
   *
   * @remarks
   * Cancels a lifecycle execution – a single run of lifecycle actions that a lifecycle policy or a
   * StartResourceStateUpdate request started. You can only cancel an execution that hasn't reached
   * a terminal state. Cancellation is asynchronous and doesn't undo completed lifecycle actions.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelLifecycleExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelLifecycleExecution(
    request: Operations.CancelLifecycleExecutionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CancelLifecycleExecutionResponse, Operations.CancelLifecycleExecutionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/CancelLifecycleExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cancelLifecycleExecutionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelLifecycleExecutionResponseSchema },
        errorFactory: Operations.CancelLifecycleExecutionError,
      },
      options,
    );
  }

  /**
   * Create Lifecycle Policy
   *
   * @remarks
   * Creates a lifecycle policy resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateLifecyclePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLifecyclePolicy(
    request: Operations.CreateLifecyclePolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLifecyclePolicyResponse, Operations.CreateLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/CreateLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createLifecyclePolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLifecyclePolicyResponseSchema },
        errorFactory: Operations.CreateLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Create Workflow
   *
   * @remarks
   * Creates a new workflow or a new version of an existing workflow. If a workflow with the same
   * name and semantic version already exists, and your request changes its configuration, Image
   * Builder creates a new build version. If the configuration is identical to the latest build
   * version, the request fails because that workflow configuration already exists.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateWorkflowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkflow(
    request: Operations.CreateWorkflowRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateWorkflowResponse, Operations.CreateWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/CreateWorkflow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createWorkflowRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkflowResponseSchema },
        errorFactory: Operations.CreateWorkflowError,
      },
      options,
    );
  }

  /**
   * Delete Lifecycle Policy
   *
   * @remarks
   * Deletes the specified lifecycle policy resource. Deleting the policy removes its schedule, so
   * no further lifecycle runs occur for that policy. If a lifecycle execution is in progress for
   * the policy, Image Builder cancels it. Deletion doesn't revert actions that the policy already
   * applied to your resources.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteLifecyclePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLifecyclePolicy(
    request: Operations.DeleteLifecyclePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteLifecyclePolicyResponse, Operations.DeleteLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/DeleteLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "lifecyclePolicyArn", value: request.lifecyclePolicyArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteLifecyclePolicyResponseSchema },
        errorFactory: Operations.DeleteLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Workflow
   *
   * @remarks
   * Deletes a specific workflow resource. You can't delete a workflow build version while an image
   * pipeline references it. The request fails with ResourceDependencyException.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteWorkflowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkflow(
    request: Operations.DeleteWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteWorkflowResponse, Operations.DeleteWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/DeleteWorkflow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "workflowBuildVersionArn", value: request.workflowBuildVersionArn, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteWorkflowResponseSchema },
        errorFactory: Operations.DeleteWorkflowError,
      },
      options,
    );
  }

  /**
   * Distribute Image
   *
   * @remarks
   * Distributes an existing AMI to target Regions and accounts without running the full image build
   * process. This operation only runs the distribution phase on an image that has already been
   * built.
   *
   * @returns Success
   *
   * @throws {@link Operations.DistributeImageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  distributeImage(
    request: Operations.DistributeImageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DistributeImageResponse, Operations.DistributeImageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/DistributeImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => distributeImageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: distributeImageResponseSchema },
        errorFactory: Operations.DistributeImageError,
      },
      options,
    );
  }

  /**
   * Get Lifecycle Execution
   *
   * @remarks
   * Retrieves runtime information for a lifecycle execution – a single run of lifecycle actions
   * that a lifecycle policy or a StartResourceStateUpdate request started.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLifecycleExecutionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLifecycleExecution(
    request: Operations.GetLifecycleExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLifecycleExecutionResponse, Operations.GetLifecycleExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/GetLifecycleExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "lifecycleExecutionId", value: request.lifecycleExecutionId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLifecycleExecutionResponseSchema },
        errorFactory: Operations.GetLifecycleExecutionError,
      },
      options,
    );
  }

  /**
   * Get Lifecycle Policy
   *
   * @remarks
   * Retrieves details for the specified image lifecycle policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLifecyclePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLifecyclePolicy(
    request: Operations.GetLifecyclePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLifecyclePolicyResponse, Operations.GetLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/GetLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "lifecyclePolicyArn", value: request.lifecyclePolicyArn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLifecyclePolicyResponseSchema },
        errorFactory: Operations.GetLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Get Marketplace Resource
   *
   * @remarks
   * Verifies the subscription and performs resource dependency checks on the requested Amazon Web
   * Services Marketplace resource. The caller must be entitled to the resource. For Amazon Web
   * Services Marketplace components, the response contains fields to download the components and
   * their artifacts.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMarketplaceResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMarketplaceResource(
    request: Operations.GetMarketplaceResourceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetMarketplaceResourceResponse, Operations.GetMarketplaceResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetMarketplaceResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getMarketplaceResourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMarketplaceResourceResponseSchema },
        errorFactory: Operations.GetMarketplaceResourceError,
      },
      options,
    );
  }

  /**
   * Get Workflow
   *
   * @remarks
   * Retrieves a workflow resource object.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetWorkflowError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorkflow(
    request: Operations.GetWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkflowResponse, Operations.GetWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/GetWorkflow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "workflowBuildVersionArn", value: request.workflowBuildVersionArn, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkflowResponseSchema },
        errorFactory: Operations.GetWorkflowError,
      },
      options,
    );
  }

  /**
   * Import Disk Image
   *
   * @remarks
   * Imports a Windows operating system image from a verified Microsoft ISO disk file. The following
   * disk images are supported: Windows 11 Enterprise The response returns as soon as Image Builder
   * creates the new image resource in the PENDING state. The conversion from ISO file to AMI then
   * runs asynchronously on an EC2 instance that Image Builder launches with the specified
   * infrastructure configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.ImportDiskImageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  importDiskImage(
    request: Operations.ImportDiskImageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ImportDiskImageResponse, Operations.ImportDiskImageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ImportDiskImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importDiskImageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: importDiskImageResponseSchema },
        errorFactory: Operations.ImportDiskImageError,
      },
      options,
    );
  }

  /**
   * List Lifecycle Execution Resources
   *
   * @remarks
   * Lists resources that the runtime instance of the image lifecycle identified for lifecycle
   * actions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLifecycleExecutionResourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLifecycleExecutionResources(
    request: Operations.ListLifecycleExecutionResourcesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListLifecycleExecutionResourcesResponse, Operations.ListLifecycleExecutionResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListLifecycleExecutionResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listLifecycleExecutionResourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLifecycleExecutionResourcesResponseSchema },
        errorFactory: Operations.ListLifecycleExecutionResourcesError,
      },
      options,
    );
  }

  /**
   * List Lifecycle Executions
   *
   * @remarks
   * Retrieves the lifecycle runtime history for the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLifecycleExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLifecycleExecutions(
    request: Operations.ListLifecycleExecutionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListLifecycleExecutionsResponse, Operations.ListLifecycleExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListLifecycleExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listLifecycleExecutionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLifecycleExecutionsResponseSchema },
        errorFactory: Operations.ListLifecycleExecutionsError,
      },
      options,
    );
  }

  /**
   * List Lifecycle Policies
   *
   * @remarks
   * Retrieves a list of lifecycle policies in your Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLifecyclePoliciesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLifecyclePolicies(
    request: Operations.ListLifecyclePoliciesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListLifecyclePoliciesResponse, Operations.ListLifecyclePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListLifecyclePolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listLifecyclePoliciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLifecyclePoliciesResponseSchema },
        errorFactory: Operations.ListLifecyclePoliciesError,
      },
      options,
    );
  }

  /**
   * List Waiting Workflow Steps
   *
   * @remarks
   * Lists the workflow steps in your Amazon Web Services account that have paused at a
   * WaitForAction step, and are waiting for you to respond. To send a response, call
   * SendWorkflowStepAction.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListWaitingWorkflowStepsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWaitingWorkflowSteps(
    request: Operations.ListWaitingWorkflowStepsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListWaitingWorkflowStepsResponse, Operations.ListWaitingWorkflowStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListWaitingWorkflowSteps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listWaitingWorkflowStepsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listWaitingWorkflowStepsResponseSchema },
        errorFactory: Operations.ListWaitingWorkflowStepsError,
      },
      options,
    );
  }

  /**
   * List Workflow Build Versions
   *
   * @remarks
   * Returns a list of build versions for a specific workflow resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListWorkflowBuildVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkflowBuildVersions(
    request: Operations.ListWorkflowBuildVersionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListWorkflowBuildVersionsResponse, Operations.ListWorkflowBuildVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListWorkflowBuildVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listWorkflowBuildVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listWorkflowBuildVersionsResponseSchema },
        errorFactory: Operations.ListWorkflowBuildVersionsError,
      },
      options,
    );
  }

  /**
   * List Workflows
   *
   * @remarks
   * Lists workflow versions based on filtering parameters. To list the build versions of a specific
   * workflow version, call ListWorkflowBuildVersions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListWorkflowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkflows(
    request: Operations.ListWorkflowsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListWorkflowsResponse, Operations.ListWorkflowsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListWorkflows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listWorkflowsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listWorkflowsResponseSchema },
        errorFactory: Operations.ListWorkflowsError,
      },
      options,
    );
  }

  /**
   * Retry Image
   *
   * @remarks
   * Retries a failed or canceled image build without rebuilding the phases that already completed.
   * The image re-runs asynchronously in place: the same build version returns to the test or
   * distribution phase where it failed and continues from there. No new image build version is
   * created. Retry is only supported for AMI-based images.
   *
   * @returns Success
   *
   * @throws {@link Operations.RetryImageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  retryImage(
    request: Operations.RetryImageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<RetryImageResponse, Operations.RetryImageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/RetryImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => retryImageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: retryImageResponseSchema },
        errorFactory: Operations.RetryImageError,
      },
      options,
    );
  }

  /**
   * Send Workflow Step Action
   *
   * @remarks
   * Sends an action to a workflow step that has paused at a WaitForAction step, so that image
   * creation can continue. To find the steps that are waiting for an action, call
   * ListWaitingWorkflowSteps.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendWorkflowStepActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendWorkflowStepAction(
    request: Operations.SendWorkflowStepActionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SendWorkflowStepActionResponse, Operations.SendWorkflowStepActionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/SendWorkflowStepAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sendWorkflowStepActionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sendWorkflowStepActionResponseSchema },
        errorFactory: Operations.SendWorkflowStepActionError,
      },
      options,
    );
  }

  /**
   * Start Resource State Update
   *
   * @remarks
   * Begins an ad-hoc state change for the specified image build version. This is a one-time
   * operation - if you schedule the update, it runs only once. If the request includes underlying
   * resources, or schedules the update far enough in the future, Image Builder runs the update as
   * an asynchronous lifecycle execution and returns its identifier. Otherwise, for target states
   * other than DELETED, the state change applies immediately. If a request that starts a lifecycle
   * execution arrives while the image already has one in progress, Image Builder rejects it.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartResourceStateUpdateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startResourceStateUpdate(
    request: Operations.StartResourceStateUpdateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartResourceStateUpdateResponse, Operations.StartResourceStateUpdateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/StartResourceStateUpdate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startResourceStateUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startResourceStateUpdateResponseSchema },
        errorFactory: Operations.StartResourceStateUpdateError,
      },
      options,
    );
  }

  /**
   * Update Lifecycle Policy
   *
   * @remarks
   * Updates the specified lifecycle policy. The request replaces the existing policy configuration
   * rather than merging changes, so re-specify every setting that you want to keep. The
   * resourceType must match the existing policy's value.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateLifecyclePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2ImageBuilderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLifecyclePolicy(
    request: Operations.UpdateLifecyclePolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateLifecyclePolicyResponse, Operations.UpdateLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/UpdateLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateLifecyclePolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateLifecyclePolicyResponseSchema },
        errorFactory: Operations.UpdateLifecyclePolicyError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CancelLifecycleExecutionRequestParams = {
    body?: CancelLifecycleExecutionRequest;
  };

  export class CancelLifecycleExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelLifecycleExecutionError> = [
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

  export type CreateLifecyclePolicyRequestParams = {
    body?: CreateLifecyclePolicyRequest;
  };

  export class CreateLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"dryRunOperationException", DryRunOperationException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLifecyclePolicyError> = [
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

  export type CreateWorkflowRequestParams = {
    body?: CreateWorkflowRequest;
  };

  export class CreateWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"dryRunOperationException", DryRunOperationException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkflowError> = [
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

  export type DeleteLifecyclePolicyRequest = {
    /** The Amazon Resource Name (ARN) of the lifecycle policy resource to delete. */
    lifecyclePolicyArn: string;
  };

  export class DeleteLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLifecyclePolicyError> = [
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

  export type DeleteWorkflowRequest = {
    /** The Amazon Resource Name (ARN) of the workflow resource to delete. */
    workflowBuildVersionArn: string;
  };

  export class DeleteWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkflowError> = [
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

  export type DistributeImageRequestParams = {
    body?: DistributeImageRequest;
  };

  export class DistributeImageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DistributeImageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 429,
        kind: "callRateLimitExceededException",
        decode: { kind: "json", schema: callRateLimitExceededExceptionSchema },
      },
      { on: 400, kind: "clientException", decode: { kind: "json", schema: clientExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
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

  export type GetLifecycleExecutionRequest = {
    /** The unique identifier for a runtime instance of the lifecycle policy. */
    lifecycleExecutionId: string;
  };

  export class GetLifecycleExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLifecycleExecutionError> = [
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

  export type GetLifecyclePolicyRequest = {
    /** Specifies the Amazon Resource Name (ARN) of the image lifecycle policy resource to get. */
    lifecyclePolicyArn: string;
  };

  export class GetLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLifecyclePolicyError> = [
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

  export type GetMarketplaceResourceRequestParams = {
    body?: GetMarketplaceResourceRequest;
  };

  export class GetMarketplaceResourceError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMarketplaceResourceError> = [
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

  export type GetWorkflowRequest = {
    /**
     * The Amazon Resource Name (ARN) of the workflow resource that you want to get. You can specify
     * a build version ARN, or a version ARN with or without wildcards (x) in its version segments.
     * Image Builder resolves version and wildcard ARNs to the most recent matching build version.
     */
    workflowBuildVersionArn: string;
  };

  export class GetWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkflowError> = [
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

  export type ImportDiskImageRequestParams = {
    body?: ImportDiskImageRequest;
  };

  export class ImportDiskImageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"clientException", ClientException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportDiskImageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "clientException", decode: { kind: "json", schema: clientExceptionSchema } },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ListLifecycleExecutionResourcesRequestParams = {
    body?: ListLifecycleExecutionResourcesRequest;
  };

  export class ListLifecycleExecutionResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLifecycleExecutionResourcesError> = [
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

  export type ListLifecycleExecutionsRequestParams = {
    body?: ListLifecycleExecutionsRequest;
  };

  export class ListLifecycleExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLifecycleExecutionsError> = [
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

  export type ListLifecyclePoliciesRequestParams = {
    body?: ListLifecyclePoliciesRequest;
  };

  export class ListLifecyclePoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLifecyclePoliciesError> = [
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

  export type ListWaitingWorkflowStepsRequestParams = {
    body?: ListWaitingWorkflowStepsRequest;
  };

  export class ListWaitingWorkflowStepsError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWaitingWorkflowStepsError> = [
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

  export type ListWorkflowBuildVersionsRequestParams = {
    body?: ListWorkflowBuildVersionsRequest;
  };

  export class ListWorkflowBuildVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkflowBuildVersionsError> = [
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

  export type ListWorkflowsRequestParams = {
    body?: ListWorkflowsRequest;
  };

  export class ListWorkflowsError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkflowsError> = [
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

  export type RetryImageRequestParams = {
    body?: RetryImageRequest;
  };

  export class RetryImageError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetryImageError> = [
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

  export type SendWorkflowStepActionRequestParams = {
    body?: SendWorkflowStepActionRequest;
  };

  export class SendWorkflowStepActionError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendWorkflowStepActionError> = [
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

  export type StartResourceStateUpdateRequestParams = {
    body?: StartResourceStateUpdateRequest;
  };

  export class StartResourceStateUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartResourceStateUpdateError> = [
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

  export type UpdateLifecyclePolicyRequestParams = {
    body?: UpdateLifecyclePolicyRequest;
  };

  export class UpdateLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"callRateLimitExceededException", CallRateLimitExceededException>
      | Declared<"clientException", ClientException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLifecyclePolicyError> = [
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
