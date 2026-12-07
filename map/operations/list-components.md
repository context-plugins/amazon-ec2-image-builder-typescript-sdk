<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListComponents — operations

Accessor: `client.listComponents` · Source: `src/resources/list-components.ts` · 1 operation · Request and error types: namespace `ListComponents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listComponents

- **Signature**: `listComponents(request?: ListComponents.ListComponentsRequestParams, options?: RequestOptions): ApiPromise<ListComponentsResponse, ListComponents.ListComponentsError>`
- **Wire**: `POST /ListComponents`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListComponentsResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `ListComponents.ListComponentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListComponents.ListComponentsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListComponentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListComponentsRequest` | `listComponentsRequestSchema` | `src/models/list-components-request.ts` |
| `ListComponentsResponse` | `listComponentsResponseSchema` | `src/models/list-components-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

