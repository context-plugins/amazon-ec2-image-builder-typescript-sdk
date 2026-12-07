<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getcontainerrecipe — operations

Accessor: `client.getcontainerrecipe` · Source: `src/resources/getcontainerrecipe.ts` · 1 operation · Request and error types: namespace `Getcontainerrecipe`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getContainerRecipe

- **Signature**: `getContainerRecipe(request: Getcontainerrecipe.GetContainerRecipeRequest, options?: RequestOptions): ApiPromise<GetContainerRecipeResponse, Getcontainerrecipe.GetContainerRecipeError>`
- **Wire**: `GET /GetContainerRecipe`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetContainerRecipeResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Getcontainerrecipe.GetContainerRecipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getcontainerrecipe.GetContainerRecipeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `containerRecipeArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetContainerRecipeResponse` | `getContainerRecipeResponseSchema` | `src/models/get-container-recipe-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

