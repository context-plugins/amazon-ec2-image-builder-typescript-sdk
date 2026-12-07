<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getimage — operations

Accessor: `client.getimage` · Source: `src/resources/getimage.ts` · 1 operation · Request and error types: namespace `Getimage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getImage

- **Signature**: `getImage(request: Getimage.GetImageRequest, options?: RequestOptions): ApiPromise<GetImageResponse, Getimage.GetImageError>`
- **Wire**: `GET /GetImage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetImageResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Getimage.GetImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getimage.GetImageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `imageBuildVersionArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetImageResponse` | `getImageResponseSchema` | `src/models/get-image-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

