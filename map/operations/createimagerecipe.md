<!-- Generated file — do not edit; regenerated with the SDK. -->

# Createimagerecipe — operations

Accessor: `client.createimagerecipe` · Source: `src/resources/createimagerecipe.ts` · 1 operation · Request and error types: namespace `Createimagerecipe`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createImageRecipe

- **Signature**: `createImageRecipe(request?: Createimagerecipe.CreateImageRecipeRequestParams, options?: RequestOptions): ApiPromise<CreateImageRecipeResponse, Createimagerecipe.CreateImageRecipeError>`
- **Wire**: `PUT /CreateImageRecipe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateImageRecipeResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Createimagerecipe.CreateImageRecipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"dryRunOperationException"` [412] `DryRunOperationException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Createimagerecipe.CreateImageRecipeRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateImageRecipeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateImageRecipeRequest` | `createImageRecipeRequestSchema` | `src/models/create-image-recipe-request.ts` |
| `CreateImageRecipeResponse` | `createImageRecipeResponseSchema` | `src/models/create-image-recipe-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `DryRunOperationException` | `dryRunOperationExceptionSchema` | `src/models/dry-run-operation-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

