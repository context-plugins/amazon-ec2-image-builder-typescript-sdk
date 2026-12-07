<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listimagebuildversions — operations

Accessor: `client.listimagebuildversions` · Source: `src/resources/listimagebuildversions.ts` · 1 operation · Request and error types: namespace `Listimagebuildversions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listImageBuildVersions

- **Signature**: `listImageBuildVersions(request?: Listimagebuildversions.ListImageBuildVersionsRequestParams, options?: RequestOptions): ApiPromise<ListImageBuildVersionsResponse, Listimagebuildversions.ListImageBuildVersionsError>`
- **Wire**: `POST /ListImageBuildVersions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImageBuildVersionsResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Listimagebuildversions.ListImageBuildVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listimagebuildversions.ListImageBuildVersionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListImageBuildVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListImageBuildVersionsRequest` | `listImageBuildVersionsRequestSchema` | `src/models/list-image-build-versions-request.ts` |
| `ListImageBuildVersionsResponse` | `listImageBuildVersionsResponseSchema` | `src/models/list-image-build-versions-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

