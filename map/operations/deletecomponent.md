<!-- Generated file — do not edit; regenerated with the SDK. -->

# Deletecomponent — operations

Accessor: `client.deletecomponent` · Source: `src/resources/deletecomponent.ts` · 1 operation · Request and error types: namespace `Deletecomponent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteComponent

- **Signature**: `deleteComponent(request: Deletecomponent.DeleteComponentRequest, options?: RequestOptions): ApiPromise<DeleteComponentResponse, Deletecomponent.DeleteComponentError>`
- **Wire**: `DELETE /DeleteComponent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteComponentResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Deletecomponent.DeleteComponentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deletecomponent.DeleteComponentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `componentBuildVersionArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteComponentResponse` | `deleteComponentResponseSchema` | `src/models/delete-component-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

