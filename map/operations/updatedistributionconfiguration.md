<!-- Generated file — do not edit; regenerated with the SDK. -->

# Updatedistributionconfiguration — operations

Accessor: `client.updatedistributionconfiguration` · Source: `src/resources/updatedistributionconfiguration.ts` · 1 operation · Request and error types: namespace `Updatedistributionconfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### updateDistributionConfiguration

- **Signature**: `updateDistributionConfiguration(request?: Updatedistributionconfiguration.UpdateDistributionConfigurationRequestParams, options?: RequestOptions): ApiPromise<UpdateDistributionConfigurationResponse, Updatedistributionconfiguration.UpdateDistributionConfigurationError>`
- **Wire**: `PUT /UpdateDistributionConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDistributionConfigurationResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Updatedistributionconfiguration.UpdateDistributionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Updatedistributionconfiguration.UpdateDistributionConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateDistributionConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateDistributionConfigurationRequest` | `updateDistributionConfigurationRequestSchema` | `src/models/update-distribution-configuration-request.ts` |
| `UpdateDistributionConfigurationResponse` | `updateDistributionConfigurationResponseSchema` | `src/models/update-distribution-configuration-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

