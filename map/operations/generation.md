<!-- Generated file — do not edit; regenerated with the SDK. -->

# Generation — operations

Accessor: `client.generation` · Source: `src/resources/generation.ts` · 9 operations · Request and error types: namespace `Generation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `sapling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### saplingAcceptCompletion

- **Signature**: `saplingAcceptCompletion(request: Generation.SaplingAcceptCompletionRequest, options?: RequestOptions): ApiPromise<ApiV1CompleteAcceptResponse, Generation.SaplingAcceptCompletionError>`
- **Wire**: `POST /api/v1/complete/{completion_hash}/accept`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CompleteAcceptResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingAcceptCompletionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV1CompleteAcceptResponseSaplingAcceptCompletion"` [400] `ApiV1CompleteAcceptResponseSaplingAcceptCompletion` · `"error"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"error2"` [403] `Error` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingAcceptCompletionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `completionHash` | `path` | `completion_hash` | `string` | yes |
| `body` | `body` | — | `ApiV1CompleteAcceptRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CompleteAcceptRequest` | `apiV1CompleteAcceptRequestSchema` | `src/models/api-v1-complete-accept-request.ts` |
| `ApiV1CompleteAcceptResponse` | `apiV1CompleteAcceptResponseSchema` | `src/models/api-v1-complete-accept-response.ts` |
| `ApiV1CompleteAcceptResponseSaplingAcceptCompletion` | `apiV1CompleteAcceptResponseSaplingAcceptCompletionSchema` | `src/models/unions/api-v1-complete-accept-response-sapling-accept-completion.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |

### saplingAutocomplete

- **Signature**: `saplingAutocomplete(request: Generation.SaplingAutocompleteRequest, options?: RequestOptions): ApiPromise<ApiV1CompleteResponse, Generation.SaplingAutocompleteError>`
- **Wire**: `POST /api/v1/complete`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CompleteResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingAutocompleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"rateLimited1"` [429] `RateLimited1` · `"error3"` [500] `Error` · `"error4"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingAutocompleteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1CompleteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CompleteRequest` | `apiV1CompleteRequestSchema` | `src/models/api-v1-complete-request.ts` |
| `ApiV1CompleteResponse` | `apiV1CompleteResponseSchema` | `src/models/unions/api-v1-complete-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

### saplingParaphrase

- **Signature**: `saplingParaphrase(request: Generation.SaplingParaphraseRequest, options?: RequestOptions): ApiPromise<ApiV1ParaphraseResponse, Generation.SaplingParaphraseError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /api/v1/paraphrase`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ParaphraseResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingParaphraseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"error3"` [403] `Error` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"rateLimited1"` [429] `RateLimited1` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingParaphraseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1ParaphraseRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1ParaphraseRequest` | `apiV1ParaphraseRequestSchema` | `src/models/api-v1-paraphrase-request.ts` |
| `ApiV1ParaphraseResponse` | `apiV1ParaphraseResponseSchema` | `src/models/api-v1-paraphrase-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

### saplingRephrase

- **Signature**: `saplingRephrase(request: Generation.SaplingRephraseRequest, options?: RequestOptions): ApiPromise<ApiV1SentimentResponse, Generation.SaplingRephraseError>`
- **Wire**: `POST /api/v1/rephrase`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SentimentResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingRephraseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"rateLimited1"` [429] `RateLimited1` · `"error3"` [500] `Error` · `"error4"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingRephraseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1RephraseRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1RephraseRequest` | `apiV1RephraseRequestSchema` | `src/models/api-v1-rephrase-request.ts` |
| `ApiV1SentimentResponse` | `apiV1SentimentResponseSchema` | `src/models/api-v1-sentiment-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

### saplingSentenceSplit

- **Signature**: `saplingSentenceSplit(request: Generation.SaplingSentenceSplitRequest, options?: RequestOptions): ApiPromise<ApiV1SentenceSplitResponse, Generation.SaplingSentenceSplitError>`
- **Wire**: `POST /api/v1/sentence_split`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SentenceSplitResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSentenceSplitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"error3"` [403] `Error` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"rateLimited1"` [429] `RateLimited1` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSentenceSplitRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SentenceSplitRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SentenceSplitRequest` | `apiV1SentenceSplitRequestSchema` | `src/models/api-v1-sentence-split-request.ts` |
| `ApiV1SentenceSplitResponse` | `apiV1SentenceSplitResponseSchema` | `src/models/api-v1-sentence-split-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

### saplingSimplify

- **Signature**: `saplingSimplify(request: Generation.SaplingSimplifyRequest, options?: RequestOptions): ApiPromise<ApiV1ClassifyResponse, Generation.SaplingSimplifyError>`
- **Wire**: `POST /api/v1/simplify`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ClassifyResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSimplifyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"rateLimited1"` [429] `RateLimited1` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSimplifyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SimplifyRequestSaplingSimplify` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SimplifyRequestSaplingSimplify` | `apiV1SimplifyRequestSaplingSimplifySchema` | `src/models/unions/api-v1-simplify-request-sapling-simplify.ts` |
| `ApiV1ClassifyResponse` | `apiV1ClassifyResponseSchema` | `src/models/api-v1-classify-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

### saplingSummarize

- **Signature**: `saplingSummarize(request: Generation.SaplingSummarizeRequest, options?: RequestOptions): ApiPromise<ApiV1ClassifyResponse, Generation.SaplingSummarizeError>`
- **Wire**: `POST /api/v1/summarize`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ClassifyResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSummarizeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"rateLimited1"` [429] `RateLimited1` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSummarizeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SummarizeRequestSaplingSummarize` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SummarizeRequestSaplingSummarize` | `apiV1SummarizeRequestSaplingSummarizeSchema` | `src/models/unions/api-v1-summarize-request-sapling-summarize.ts` |
| `ApiV1ClassifyResponse` | `apiV1ClassifyResponseSchema` | `src/models/api-v1-classify-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

### saplingSummarizeFile

- **Signature**: `saplingSummarizeFile(request: Generation.SaplingSummarizeFileRequest, options?: RequestOptions): ApiPromise<ApiV1FileSummarizeResponse, Generation.SaplingSummarizeFileError>`
- **Wire**: `POST /api/v1/file-summarize`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `multipart/form-data` — every field marked `form`. `file` and `jsonParams` are file parts, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1FileSummarizeResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSummarizeFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV1FileExtract400Error1"` [400] `ApiV1FileExtract400Error1` · `"error"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"error2"` [403] `Error` · `"apiV1FileExtract413Error1"` [413] `ApiV1FileExtract413Error1` · `"rateLimited1"` [429] `RateLimited1` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSummarizeFileRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `returnUsageQuery` | `query` | `return_usageQuery` | `boolean` | no | `false` |
| `key` | `query` | — | `string` | no | — |
| `file` | `form` | — | `FileInput` | yes | — |
| `jsonParams` | `form` | — | `FileInput` | no | — |
| `returnUsage` | `form` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1FileSummarizeResponse` | `apiV1FileSummarizeResponseSchema` | `src/models/api-v1-file-summarize-response.ts` |
| `ApiV1FileExtract400Error1` | `apiV1FileExtract400Error1Schema` | `src/models/api-v1-file-extract400-error1.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `ApiV1FileExtract413Error1` | `apiV1FileExtract413Error1Schema` | `src/models/api-v1-file-extract413-error1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

### saplingTranslate

- **Signature**: `saplingTranslate(request: Generation.SaplingTranslateRequest, options?: RequestOptions): ApiPromise<ApiV1ClassifyResponse, Generation.SaplingTranslateError>`
- **Wire**: `POST /api/v1/translate`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ClassifyResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingTranslateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequired1"` [402] `PaymentRequired1` · `"payloadTooLarge1"` [413] `PayloadTooLarge1` · `"rateLimited1"` [429] `RateLimited1` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingTranslateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1TranslateRequestSaplingTranslate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1TranslateRequestSaplingTranslate` | `apiV1TranslateRequestSaplingTranslateSchema` | `src/models/unions/api-v1-translate-request-sapling-translate.ts` |
| `ApiV1ClassifyResponse` | `apiV1ClassifyResponseSchema` | `src/models/api-v1-classify-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequired1` | `paymentRequired1Schema` | `src/models/payment-required1.ts` |
| `PayloadTooLarge1` | `payloadTooLarge1Schema` | `src/models/payload-too-large1.ts` |
| `RateLimited1` | `rateLimited1Schema` | `src/models/rate-limited1.ts` |

