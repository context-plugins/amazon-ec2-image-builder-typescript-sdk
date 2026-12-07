<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listworkflowstepexecutions — operations

Accessor: `client.listworkflowstepexecutions` · Source: `src/resources/listworkflowstepexecutions.ts` · 1 operation · Request and error types: namespace `Listworkflowstepexecutions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listWorkflowStepExecutions

- **Signature**: `listWorkflowStepExecutions(request?: Listworkflowstepexecutions.ListWorkflowStepExecutionsRequestParams, options?: RequestOptions): ApiPromise<ListWorkflowStepExecutionsResponse, Listworkflowstepexecutions.ListWorkflowStepExecutionsError>`
- **Wire**: `POST /ListWorkflowStepExecutions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWorkflowStepExecutionsResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Listworkflowstepexecutions.ListWorkflowStepExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"callRateLimitExceededException"` [429] `CallRateLimitExceededException` · `"clientException"` [400] `ClientException` · `"forbiddenException"` [403] `ForbiddenException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listworkflowstepexecutions.ListWorkflowStepExecutionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListWorkflowStepExecutionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkflowStepExecutionsRequest` | `listWorkflowStepExecutionsRequestSchema` | `src/models/list-workflow-step-executions-request.ts` |
| `ListWorkflowStepExecutionsResponse` | `listWorkflowStepExecutionsResponseSchema` | `src/models/list-workflow-step-executions-response.ts` |
| `CallRateLimitExceededException` | `callRateLimitExceededExceptionSchema` | `src/models/call-rate-limit-exceeded-exception.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

