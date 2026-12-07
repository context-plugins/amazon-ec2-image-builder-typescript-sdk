<!-- Generated file — do not edit; regenerated with the SDK. -->

# Createimagepipeline — operations

Accessor: `client.createimagepipeline` · Source: `src/resources/createimagepipeline.ts` · 1 operation · Request and error types: namespace `Createimagepipeline`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createImagePipeline

- **Signature**: `createImagePipeline(request?: Createimagepipeline.CreateImagePipelineRequestParams, options?: RequestOptions): ApiPromise<CreateImagePipelineResponse, Createimagepipeline.CreateImagePipelineError>`
- **Wire**: `PUT /CreateImagePipeline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateImagePipelineResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Createimagepipeline.CreateImagePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"dryRunOperationException"` [412] `DryRunOperationException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Createimagepipeline.CreateImagePipelineRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateImagePipelineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateImagePipelineRequest` | `createImagePipelineRequestSchema` | `src/models/create-image-pipeline-request.ts` |
| `CreateImagePipelineResponse` | `createImagePipelineResponseSchema` | `src/models/create-image-pipeline-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `DryRunOperationException` | `dryRunOperationExceptionSchema` | `src/models/dry-run-operation-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

