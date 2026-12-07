<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listimagepipelines — operations

Accessor: `client.listimagepipelines` · Source: `src/resources/listimagepipelines.ts` · 1 operation · Request and error types: namespace `Listimagepipelines`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listImagePipelines

- **Signature**: `listImagePipelines(request?: Listimagepipelines.ListImagePipelinesRequestParams, options?: RequestOptions): ApiPromise<ListImagePipelinesResponse, Listimagepipelines.ListImagePipelinesError>`
- **Wire**: `POST /ListImagePipelines`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImagePipelinesResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Listimagepipelines.ListImagePipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listimagepipelines.ListImagePipelinesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListImagePipelinesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListImagePipelinesRequest` | `listImagePipelinesRequestSchema` | `src/models/list-image-pipelines-request.ts` |
| `ListImagePipelinesResponse` | `listImagePipelinesResponseSchema` | `src/models/list-image-pipelines-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

