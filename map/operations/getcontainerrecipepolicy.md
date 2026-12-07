<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getcontainerrecipepolicy — operations

Accessor: `client.getcontainerrecipepolicy` · Source: `src/resources/getcontainerrecipepolicy.ts` · 1 operation · Request and error types: namespace `Getcontainerrecipepolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getContainerRecipePolicy

- **Signature**: `getContainerRecipePolicy(request: Getcontainerrecipepolicy.GetContainerRecipePolicyRequest, options?: RequestOptions): ApiPromise<GetContainerRecipePolicyResponse, Getcontainerrecipepolicy.GetContainerRecipePolicyError>`
- **Wire**: `GET /GetContainerRecipePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetContainerRecipePolicyResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Getcontainerrecipepolicy.GetContainerRecipePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"forbiddenException"` [403] `ForbiddenException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getcontainerrecipepolicy.GetContainerRecipePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `containerRecipeArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetContainerRecipePolicyResponse` | `getContainerRecipePolicyResponseSchema` | `src/models/get-container-recipe-policy-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

