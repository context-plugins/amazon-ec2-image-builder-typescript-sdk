<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listimagepipelineimages — operations

Accessor: `client.listimagepipelineimages` · Source: `src/resources/listimagepipelineimages.ts` · 1 operation · Request and error types: namespace `Listimagepipelineimages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listImagePipelineImages

- **Signature**: `listImagePipelineImages(request?: Listimagepipelineimages.ListImagePipelineImagesRequestParams, options?: RequestOptions): ApiPromise<ListImagePipelineImagesResponse, Listimagepipelineimages.ListImagePipelineImagesError>`
- **Wire**: `POST /ListImagePipelineImages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImagePipelineImagesResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Listimagepipelineimages.ListImagePipelineImagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listimagepipelineimages.ListImagePipelineImagesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListImagePipelineImagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListImagePipelineImagesRequest` | `listImagePipelineImagesRequestSchema` | `src/models/list-image-pipeline-images-request.ts` |
| `ListImagePipelineImagesResponse` | `listImagePipelineImagesResponseSchema` | `src/models/list-image-pipeline-images-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

