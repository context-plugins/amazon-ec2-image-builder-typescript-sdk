<!-- Generated file — do not edit; regenerated with the SDK. -->

# Startimagepipelineexecution — operations

Accessor: `client.startimagepipelineexecution` · Source: `src/resources/startimagepipelineexecution.ts` · 1 operation · Request and error types: namespace `Startimagepipelineexecution`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### startImagePipelineExecution

- **Signature**: `startImagePipelineExecution(request?: Startimagepipelineexecution.StartImagePipelineExecutionRequestParams, options?: RequestOptions): ApiPromise<StartImagePipelineExecutionResponse, Startimagepipelineexecution.StartImagePipelineExecutionError>`
- **Wire**: `PUT /StartImagePipelineExecution`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartImagePipelineExecutionResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Startimagepipelineexecution.StartImagePipelineExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Startimagepipelineexecution.StartImagePipelineExecutionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartImagePipelineExecutionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartImagePipelineExecutionRequest` | `startImagePipelineExecutionRequestSchema` | `src/models/start-image-pipeline-execution-request.ts` |
| `StartImagePipelineExecutionResponse` | `startImagePipelineExecutionResponseSchema` | `src/models/start-image-pipeline-execution-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

