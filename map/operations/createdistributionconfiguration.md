<!-- Generated file — do not edit; regenerated with the SDK. -->

# Createdistributionconfiguration — operations

Accessor: `client.createdistributionconfiguration` · Source: `src/resources/createdistributionconfiguration.ts` · 1 operation · Request and error types: namespace `Createdistributionconfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDistributionConfiguration

- **Signature**: `createDistributionConfiguration(request?: Createdistributionconfiguration.CreateDistributionConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateDistributionConfigurationResponse, Createdistributionconfiguration.CreateDistributionConfigurationError>`
- **Wire**: `PUT /CreateDistributionConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDistributionConfigurationResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Createdistributionconfiguration.CreateDistributionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"dryRunOperationException"` [412] `DryRunOperationException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Createdistributionconfiguration.CreateDistributionConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateDistributionConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDistributionConfigurationRequest` | `createDistributionConfigurationRequestSchema` | `src/models/create-distribution-configuration-request.ts` |
| `CreateDistributionConfigurationResponse` | `createDistributionConfigurationResponseSchema` | `src/models/create-distribution-configuration-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `DryRunOperationException` | `dryRunOperationExceptionSchema` | `src/models/dry-run-operation-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

