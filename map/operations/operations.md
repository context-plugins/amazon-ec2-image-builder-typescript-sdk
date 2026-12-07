<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 21 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelLifecycleExecution

- **Signature**: `cancelLifecycleExecution(request?: Operations.CancelLifecycleExecutionRequestParams, options?: RequestOptions): ApiPromise<CancelLifecycleExecutionResponse, Operations.CancelLifecycleExecutionError>`
- **Wire**: `PUT /CancelLifecycleExecution`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelLifecycleExecutionResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.CancelLifecycleExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelLifecycleExecutionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CancelLifecycleExecutionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelLifecycleExecutionRequest` | `cancelLifecycleExecutionRequestSchema` | `src/models/cancel-lifecycle-execution-request.ts` |
| `CancelLifecycleExecutionResponse` | `cancelLifecycleExecutionResponseSchema` | `src/models/cancel-lifecycle-execution-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### createLifecyclePolicy

- **Signature**: `createLifecyclePolicy(request?: Operations.CreateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<CreateLifecyclePolicyResponse, Operations.CreateLifecyclePolicyError>`
- **Wire**: `PUT /CreateLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLifecyclePolicyResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.CreateLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"dryRunOperationException"` [412] `DryRunOperationException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateLifecyclePolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateLifecyclePolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateLifecyclePolicyRequest` | `createLifecyclePolicyRequestSchema` | `src/models/create-lifecycle-policy-request.ts` |
| `CreateLifecyclePolicyResponse` | `createLifecyclePolicyResponseSchema` | `src/models/create-lifecycle-policy-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `DryRunOperationException` | `dryRunOperationExceptionSchema` | `src/models/dry-run-operation-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### createWorkflow

- **Signature**: `createWorkflow(request?: Operations.CreateWorkflowRequestParams, options?: RequestOptions): ApiPromise<CreateWorkflowResponse, Operations.CreateWorkflowError>`
- **Wire**: `PUT /CreateWorkflow`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkflowResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.CreateWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"dryRunOperationException"` [412] `DryRunOperationException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateWorkflowRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateWorkflowRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateWorkflowRequest` | `createWorkflowRequestSchema` | `src/models/create-workflow-request.ts` |
| `CreateWorkflowResponse` | `createWorkflowResponseSchema` | `src/models/create-workflow-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `DryRunOperationException` | `dryRunOperationExceptionSchema` | `src/models/dry-run-operation-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### deleteLifecyclePolicy

- **Signature**: `deleteLifecyclePolicy(request: Operations.DeleteLifecyclePolicyRequest, options?: RequestOptions): ApiPromise<DeleteLifecyclePolicyResponse, Operations.DeleteLifecyclePolicyError>`
- **Wire**: `DELETE /DeleteLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteLifecyclePolicyResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.DeleteLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteLifecyclePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `lifecyclePolicyArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteLifecyclePolicyResponse` | `deleteLifecyclePolicyResponseSchema` | `src/models/delete-lifecycle-policy-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### deleteWorkflow

- **Signature**: `deleteWorkflow(request: Operations.DeleteWorkflowRequest, options?: RequestOptions): ApiPromise<DeleteWorkflowResponse, Operations.DeleteWorkflowError>`
- **Wire**: `DELETE /DeleteWorkflow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteWorkflowResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.DeleteWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowBuildVersionArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteWorkflowResponse` | `deleteWorkflowResponseSchema` | `src/models/delete-workflow-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### distributeImage

- **Signature**: `distributeImage(request?: Operations.DistributeImageRequestParams, options?: RequestOptions): ApiPromise<DistributeImageResponse, Operations.DistributeImageError>`
- **Wire**: `PUT /DistributeImage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DistributeImageResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.DistributeImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DistributeImageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DistributeImageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DistributeImageRequest` | `distributeImageRequestSchema` | `src/models/distribute-image-request.ts` |
| `DistributeImageResponse` | `distributeImageResponseSchema` | `src/models/distribute-image-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getLifecycleExecution

- **Signature**: `getLifecycleExecution(request: Operations.GetLifecycleExecutionRequest, options?: RequestOptions): ApiPromise<GetLifecycleExecutionResponse, Operations.GetLifecycleExecutionError>`
- **Wire**: `GET /GetLifecycleExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLifecycleExecutionResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.GetLifecycleExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLifecycleExecutionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `lifecycleExecutionId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLifecycleExecutionResponse` | `getLifecycleExecutionResponseSchema` | `src/models/get-lifecycle-execution-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getLifecyclePolicy

- **Signature**: `getLifecyclePolicy(request: Operations.GetLifecyclePolicyRequest, options?: RequestOptions): ApiPromise<GetLifecyclePolicyResponse, Operations.GetLifecyclePolicyError>`
- **Wire**: `GET /GetLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLifecyclePolicyResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.GetLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLifecyclePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `lifecyclePolicyArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLifecyclePolicyResponse` | `getLifecyclePolicyResponseSchema` | `src/models/get-lifecycle-policy-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getMarketplaceResource

- **Signature**: `getMarketplaceResource(request?: Operations.GetMarketplaceResourceRequestParams, options?: RequestOptions): ApiPromise<GetMarketplaceResourceResponse, Operations.GetMarketplaceResourceError>`
- **Wire**: `POST /GetMarketplaceResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMarketplaceResourceResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.GetMarketplaceResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMarketplaceResourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetMarketplaceResourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMarketplaceResourceRequest` | `getMarketplaceResourceRequestSchema` | `src/models/get-marketplace-resource-request.ts` |
| `GetMarketplaceResourceResponse` | `getMarketplaceResourceResponseSchema` | `src/models/get-marketplace-resource-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getWorkflow

- **Signature**: `getWorkflow(request: Operations.GetWorkflowRequest, options?: RequestOptions): ApiPromise<GetWorkflowResponse, Operations.GetWorkflowError>`
- **Wire**: `GET /GetWorkflow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWorkflowResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.GetWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetWorkflowRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowBuildVersionArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWorkflowResponse` | `getWorkflowResponseSchema` | `src/models/get-workflow-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### importDiskImage

- **Signature**: `importDiskImage(request?: Operations.ImportDiskImageRequestParams, options?: RequestOptions): ApiPromise<ImportDiskImageResponse, Operations.ImportDiskImageError>`
- **Wire**: `PUT /ImportDiskImage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ImportDiskImageResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.ImportDiskImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"clientException"` [400] `ClientException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ImportDiskImageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ImportDiskImageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportDiskImageRequest` | `importDiskImageRequestSchema` | `src/models/import-disk-image-request.ts` |
| `ImportDiskImageResponse` | `importDiskImageResponseSchema` | `src/models/import-disk-image-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listLifecycleExecutionResources

- **Signature**: `listLifecycleExecutionResources(request?: Operations.ListLifecycleExecutionResourcesRequestParams, options?: RequestOptions): ApiPromise<ListLifecycleExecutionResourcesResponse, Operations.ListLifecycleExecutionResourcesError>`
- **Wire**: `POST /ListLifecycleExecutionResources`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLifecycleExecutionResourcesResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.ListLifecycleExecutionResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLifecycleExecutionResourcesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListLifecycleExecutionResourcesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLifecycleExecutionResourcesRequest` | `listLifecycleExecutionResourcesRequestSchema` | `src/models/list-lifecycle-execution-resources-request.ts` |
| `ListLifecycleExecutionResourcesResponse` | `listLifecycleExecutionResourcesResponseSchema` | `src/models/list-lifecycle-execution-resources-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listLifecycleExecutions

- **Signature**: `listLifecycleExecutions(request?: Operations.ListLifecycleExecutionsRequestParams, options?: RequestOptions): ApiPromise<ListLifecycleExecutionsResponse, Operations.ListLifecycleExecutionsError>`
- **Wire**: `POST /ListLifecycleExecutions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLifecycleExecutionsResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.ListLifecycleExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLifecycleExecutionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListLifecycleExecutionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLifecycleExecutionsRequest` | `listLifecycleExecutionsRequestSchema` | `src/models/list-lifecycle-executions-request.ts` |
| `ListLifecycleExecutionsResponse` | `listLifecycleExecutionsResponseSchema` | `src/models/list-lifecycle-executions-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listLifecyclePolicies

- **Signature**: `listLifecyclePolicies(request?: Operations.ListLifecyclePoliciesRequestParams, options?: RequestOptions): ApiPromise<ListLifecyclePoliciesResponse, Operations.ListLifecyclePoliciesError>`
- **Wire**: `POST /ListLifecyclePolicies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLifecyclePoliciesResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.ListLifecyclePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLifecyclePoliciesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListLifecyclePoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLifecyclePoliciesRequest` | `listLifecyclePoliciesRequestSchema` | `src/models/list-lifecycle-policies-request.ts` |
| `ListLifecyclePoliciesResponse` | `listLifecyclePoliciesResponseSchema` | `src/models/list-lifecycle-policies-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listWaitingWorkflowSteps

- **Signature**: `listWaitingWorkflowSteps(request?: Operations.ListWaitingWorkflowStepsRequestParams, options?: RequestOptions): ApiPromise<ListWaitingWorkflowStepsResponse, Operations.ListWaitingWorkflowStepsError>`
- **Wire**: `POST /ListWaitingWorkflowSteps`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWaitingWorkflowStepsResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.ListWaitingWorkflowStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListWaitingWorkflowStepsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListWaitingWorkflowStepsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWaitingWorkflowStepsRequest` | `listWaitingWorkflowStepsRequestSchema` | `src/models/list-waiting-workflow-steps-request.ts` |
| `ListWaitingWorkflowStepsResponse` | `listWaitingWorkflowStepsResponseSchema` | `src/models/list-waiting-workflow-steps-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listWorkflowBuildVersions

- **Signature**: `listWorkflowBuildVersions(request?: Operations.ListWorkflowBuildVersionsRequestParams, options?: RequestOptions): ApiPromise<ListWorkflowBuildVersionsResponse, Operations.ListWorkflowBuildVersionsError>`
- **Wire**: `POST /ListWorkflowBuildVersions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWorkflowBuildVersionsResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.ListWorkflowBuildVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListWorkflowBuildVersionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListWorkflowBuildVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkflowBuildVersionsRequest` | `listWorkflowBuildVersionsRequestSchema` | `src/models/list-workflow-build-versions-request.ts` |
| `ListWorkflowBuildVersionsResponse` | `listWorkflowBuildVersionsResponseSchema` | `src/models/list-workflow-build-versions-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listWorkflows

- **Signature**: `listWorkflows(request?: Operations.ListWorkflowsRequestParams, options?: RequestOptions): ApiPromise<ListWorkflowsResponse, Operations.ListWorkflowsError>`
- **Wire**: `POST /ListWorkflows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWorkflowsResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.ListWorkflowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListWorkflowsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListWorkflowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkflowsRequest` | `listWorkflowsRequestSchema` | `src/models/list-workflows-request.ts` |
| `ListWorkflowsResponse` | `listWorkflowsResponseSchema` | `src/models/list-workflows-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### retryImage

- **Signature**: `retryImage(request?: Operations.RetryImageRequestParams, options?: RequestOptions): ApiPromise<RetryImageResponse, Operations.RetryImageError>`
- **Wire**: `PUT /RetryImage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RetryImageResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.RetryImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RetryImageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RetryImageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RetryImageRequest` | `retryImageRequestSchema` | `src/models/retry-image-request.ts` |
| `RetryImageResponse` | `retryImageResponseSchema` | `src/models/retry-image-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### sendWorkflowStepAction

- **Signature**: `sendWorkflowStepAction(request?: Operations.SendWorkflowStepActionRequestParams, options?: RequestOptions): ApiPromise<SendWorkflowStepActionResponse, Operations.SendWorkflowStepActionError>`
- **Wire**: `PUT /SendWorkflowStepAction`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendWorkflowStepActionResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.SendWorkflowStepActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendWorkflowStepActionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SendWorkflowStepActionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SendWorkflowStepActionRequest` | `sendWorkflowStepActionRequestSchema` | `src/models/send-workflow-step-action-request.ts` |
| `SendWorkflowStepActionResponse` | `sendWorkflowStepActionResponseSchema` | `src/models/send-workflow-step-action-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### startResourceStateUpdate

- **Signature**: `startResourceStateUpdate(request?: Operations.StartResourceStateUpdateRequestParams, options?: RequestOptions): ApiPromise<StartResourceStateUpdateResponse, Operations.StartResourceStateUpdateError>`
- **Wire**: `PUT /StartResourceStateUpdate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartResourceStateUpdateResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.StartResourceStateUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartResourceStateUpdateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartResourceStateUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartResourceStateUpdateRequest` | `startResourceStateUpdateRequestSchema` | `src/models/start-resource-state-update-request.ts` |
| `StartResourceStateUpdateResponse` | `startResourceStateUpdateResponseSchema` | `src/models/start-resource-state-update-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### updateLifecyclePolicy

- **Signature**: `updateLifecyclePolicy(request?: Operations.UpdateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<UpdateLifecyclePolicyResponse, Operations.UpdateLifecyclePolicyError>`
- **Wire**: `PUT /UpdateLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateLifecyclePolicyResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Operations.UpdateLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateLifecyclePolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateLifecyclePolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateLifecyclePolicyRequest` | `updateLifecyclePolicyRequestSchema` | `src/models/update-lifecycle-policy-request.ts` |
| `UpdateLifecyclePolicyResponse` | `updateLifecyclePolicyResponseSchema` | `src/models/update-lifecycle-policy-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

