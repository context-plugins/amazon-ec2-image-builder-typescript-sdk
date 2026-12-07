<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getimagerecipepolicy — operations

Accessor: `client.getimagerecipepolicy` · Source: `src/resources/getimagerecipepolicy.ts` · 1 operation · Request and error types: namespace `Getimagerecipepolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getImageRecipePolicy

- **Signature**: `getImageRecipePolicy(request: Getimagerecipepolicy.GetImageRecipePolicyRequest, options?: RequestOptions): ApiPromise<GetImageRecipePolicyResponse, Getimagerecipepolicy.GetImageRecipePolicyError>`
- **Wire**: `GET /GetImageRecipePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetImageRecipePolicyResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Getimagerecipepolicy.GetImageRecipePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"forbiddenException"` [403] `ForbiddenException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getimagerecipepolicy.GetImageRecipePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `imageRecipeArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetImageRecipePolicyResponse` | `getImageRecipePolicyResponseSchema` | `src/models/get-image-recipe-policy-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

