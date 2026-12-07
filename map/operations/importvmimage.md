<!-- Generated file — do not edit; regenerated with the SDK. -->

# Importvmimage — operations

Accessor: `client.importvmimage` · Source: `src/resources/importvmimage.ts` · 1 operation · Request and error types: namespace `Importvmimage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-image-builder`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### importVmImage

- **Signature**: `importVmImage(request?: Importvmimage.ImportVmImageRequestParams, options?: RequestOptions): ApiPromise<ImportVmImageResponse, Importvmimage.ImportVmImageError>`
- **Wire**: `PUT /ImportVmImage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ImportVmImageResponse`
- **Error**: `AmazonEc2ImageBuilderError` with `kind: "api"`, an instance of `Importvmimage.ImportVmImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"clientException"` [400] `ClientException` · `"serviceException"` [500] `ServiceException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Importvmimage.ImportVmImageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ImportVmImageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportVmImageRequest` | `importVmImageRequestSchema` | `src/models/import-vm-image-request.ts` |
| `ImportVmImageResponse` | `importVmImageResponseSchema` | `src/models/import-vm-image-response.ts` |
| `ClientException` | `clientExceptionSchema` | `src/models/client-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

