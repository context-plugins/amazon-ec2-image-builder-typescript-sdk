<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getimagerecipe — operations

Accessor: `client.getimagerecipe` · Source: `src/resources/getimagerecipe.ts` · 1 operation · Request and error types: namespace `Getimagerecipe`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getImageRecipe

- **Signature**: `getImageRecipe(request: Getimagerecipe.GetImageRecipeRequest, options?: RequestOptions): ApiPromise<GetImageRecipeResponse, Getimagerecipe.GetImageRecipeError>`
- **Wire**: `GET /GetImageRecipe`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetImageRecipeResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Getimagerecipe.GetImageRecipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getimagerecipe.GetImageRecipeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `imageRecipeArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetImageRecipeResponse` | `getImageRecipeResponseSchema` | `src/models/get-image-recipe-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

