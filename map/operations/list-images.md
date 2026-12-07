<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListImages — operations

Accessor: `client.listImages` · Source: `src/resources/list-images.ts` · 1 operation · Request and error types: namespace `ListImages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listImages

- **Signature**: `listImages(request?: ListImages.ListImagesRequestParams, options?: RequestOptions): ApiPromise<ListImagesResponse, ListImages.ListImagesError>`
- **Wire**: `POST /ListImages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImagesResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `ListImages.ListImagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListImages.ListImagesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListImagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListImagesRequest` | `listImagesRequestSchema` | `src/models/list-images-request.ts` |
| `ListImagesResponse` | `listImagesResponseSchema` | `src/models/list-images-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

