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
- **Error arms**: `"apiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOf"` [400] `ApiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOf` · `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingAcceptCompletionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `completionHash` | `path` | `completion_hash` | `string` | yes |
| `body` | `body` | — | `ApiV1CompleteAcceptRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CompleteAcceptRequest` | `apiV1CompleteAcceptRequestSchema` | `src/models/api-v1-complete-accept-request.ts` |
| `ApiV1CompleteAcceptResponse` | `apiV1CompleteAcceptResponseSchema` | `src/models/api-v1-complete-accept-response.ts` |
| `ApiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOf` | `apiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOfSchema` | `src/models/unions/api-v1-complete-accept-response-sapling-accept-completion-any-of.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |

### saplingAutocomplete

- **Signature**: `saplingAutocomplete(request: Generation.SaplingAutocompleteRequest, options?: RequestOptions): ApiPromise<ApiV1CompleteResponseSaplingAutocomplete, Generation.SaplingAutocompleteError>`
- **Wire**: `POST /api/v1/complete`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CompleteResponseSaplingAutocomplete`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingAutocompleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"rateLimitedModel"` [429] `RateLimitedModel` · `"error3"` [500] `Error` · `"error4"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingAutocompleteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1CompleteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CompleteRequest` | `apiV1CompleteRequestSchema` | `src/models/api-v1-complete-request.ts` |
| `ApiV1CompleteResponseSaplingAutocomplete` | `apiV1CompleteResponseSaplingAutocompleteSchema` | `src/models/unions/api-v1-complete-response-sapling-autocomplete.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `RateLimitedModel` | `rateLimitedModelSchema` | `src/models/rate-limited-model.ts` |

### saplingParaphrase

- **Signature**: `saplingParaphrase(request: Generation.SaplingParaphraseRequest, options?: RequestOptions): ApiPromise<ApiV1ParaphraseResponse, Generation.SaplingParaphraseError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /api/v1/paraphrase`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1ParaphraseResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingParaphraseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"apiV1Paraphrase429ErrorSaplingParaphrase"` [429] `ApiV1Paraphrase429ErrorSaplingParaphrase` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingParaphraseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1ParaphraseRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1ParaphraseRequest` | `apiV1ParaphraseRequestSchema` | `src/models/api-v1-paraphrase-request.ts` |
| `ApiV1ParaphraseResponse` | `apiV1ParaphraseResponseSchema` | `src/models/api-v1-paraphrase-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `ApiV1Paraphrase429ErrorSaplingParaphrase` | `apiV1Paraphrase429ErrorSaplingParaphraseSchema` | `src/models/api-v1-paraphrase429-error-sapling-paraphrase.ts` |

### saplingRephrase

- **Signature**: `saplingRephrase(request: Generation.SaplingRephraseRequest, options?: RequestOptions): ApiPromise<ApiV1RephraseResponse, Generation.SaplingRephraseError>`
- **Wire**: `POST /api/v1/rephrase`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1RephraseResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingRephraseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"apiV1Rephrase429ErrorSaplingRephrase"` [429] `ApiV1Rephrase429ErrorSaplingRephrase` · `"error3"` [500] `Error` · `"error4"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingRephraseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1RephraseRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1RephraseRequest` | `apiV1RephraseRequestSchema` | `src/models/api-v1-rephrase-request.ts` |
| `ApiV1RephraseResponse` | `apiV1RephraseResponseSchema` | `src/models/api-v1-rephrase-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `ApiV1Rephrase429ErrorSaplingRephrase` | `apiV1Rephrase429ErrorSaplingRephraseSchema` | `src/models/api-v1-rephrase429-error-sapling-rephrase.ts` |

### saplingSentenceSplit

- **Signature**: `saplingSentenceSplit(request: Generation.SaplingSentenceSplitRequest, options?: RequestOptions): ApiPromise<ApiV1SentenceSplitResponse, Generation.SaplingSentenceSplitError>`
- **Wire**: `POST /api/v1/sentence_split`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SentenceSplitResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSentenceSplitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"apiV1SentenceSplit429ErrorSaplingSentenceSplit"` [429] `ApiV1SentenceSplit429ErrorSaplingSentenceSplit` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSentenceSplitRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SentenceSplitRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SentenceSplitRequest` | `apiV1SentenceSplitRequestSchema` | `src/models/api-v1-sentence-split-request.ts` |
| `ApiV1SentenceSplitResponse` | `apiV1SentenceSplitResponseSchema` | `src/models/api-v1-sentence-split-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `ApiV1SentenceSplit429ErrorSaplingSentenceSplit` | `apiV1SentenceSplit429ErrorSaplingSentenceSplitSchema` | `src/models/api-v1-sentence-split429-error-sapling-sentence-split.ts` |

### saplingSimplify

- **Signature**: `saplingSimplify(request: Generation.SaplingSimplifyRequest, options?: RequestOptions): ApiPromise<ApiV1SimplifyResponse, Generation.SaplingSimplifyError>`
- **Wire**: `POST /api/v1/simplify`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SimplifyResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSimplifyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"rateLimitedModel"` [429] `RateLimitedModel` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSimplifyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SimplifyRequestSaplingSimplifyOneOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SimplifyRequestSaplingSimplifyOneOf` | `apiV1SimplifyRequestSaplingSimplifyOneOfSchema` | `src/models/unions/api-v1-simplify-request-sapling-simplify-one-of.ts` |
| `ApiV1SimplifyResponse` | `apiV1SimplifyResponseSchema` | `src/models/api-v1-simplify-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `RateLimitedModel` | `rateLimitedModelSchema` | `src/models/rate-limited-model.ts` |

### saplingSummarize

- **Signature**: `saplingSummarize(request: Generation.SaplingSummarizeRequest, options?: RequestOptions): ApiPromise<ApiV1SummarizeResponse, Generation.SaplingSummarizeError>`
- **Wire**: `POST /api/v1/summarize`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SummarizeResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSummarizeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"apiV1Summarize429ErrorSaplingSummarize"` [429] `ApiV1Summarize429ErrorSaplingSummarize` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSummarizeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SummarizeRequestSaplingSummarizeOneOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SummarizeRequestSaplingSummarizeOneOf` | `apiV1SummarizeRequestSaplingSummarizeOneOfSchema` | `src/models/unions/api-v1-summarize-request-sapling-summarize-one-of.ts` |
| `ApiV1SummarizeResponse` | `apiV1SummarizeResponseSchema` | `src/models/api-v1-summarize-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `ApiV1Summarize429ErrorSaplingSummarize` | `apiV1Summarize429ErrorSaplingSummarizeSchema` | `src/models/api-v1-summarize429-error-sapling-summarize.ts` |

### saplingSummarizeFile

- **Signature**: `saplingSummarizeFile(request: Generation.SaplingSummarizeFileRequest, options?: RequestOptions): ApiPromise<ApiV1FileSummarizeResponse, Generation.SaplingSummarizeFileError>`
- **Wire**: `POST /api/v1/file-summarize`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `multipart/form-data` — every field marked `form`. `file` and `jsonParams` are file parts, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1FileSummarizeResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingSummarizeFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV1FileSummarize400ErrorSaplingSummarizeFile"` [400] `ApiV1FileSummarize400ErrorSaplingSummarizeFile` · `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"apiV1FileSummarize413ErrorSaplingSummarizeFile"` [413] `ApiV1FileSummarize413ErrorSaplingSummarizeFile` · `"apiV1FileSummarize429ErrorSaplingSummarizeFile"` [429] `ApiV1FileSummarize429ErrorSaplingSummarizeFile` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingSummarizeFileRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `returnUsageQuery` | `query` | `return_usage` | `boolean` | no | `false` |
| `key` | `query` | — | `string` | no | — |
| `file` | `form` | — | `FileInput` | yes | — |
| `jsonParams` | `form` | — | `FileInput` | no | — |
| `returnUsage` | `form` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1FileSummarizeResponse` | `apiV1FileSummarizeResponseSchema` | `src/models/api-v1-file-summarize-response.ts` |
| `ApiV1FileSummarize400ErrorSaplingSummarizeFile` | `apiV1FileSummarize400ErrorSaplingSummarizeFileSchema` | `src/models/api-v1-file-summarize400-error-sapling-summarize-file.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `ApiV1FileSummarize413ErrorSaplingSummarizeFile` | `apiV1FileSummarize413ErrorSaplingSummarizeFileSchema` | `src/models/api-v1-file-summarize413-error-sapling-summarize-file.ts` |
| `ApiV1FileSummarize429ErrorSaplingSummarizeFile` | `apiV1FileSummarize429ErrorSaplingSummarizeFileSchema` | `src/models/api-v1-file-summarize429-error-sapling-summarize-file.ts` |

### saplingTranslate

- **Signature**: `saplingTranslate(request: Generation.SaplingTranslateRequest, options?: RequestOptions): ApiPromise<ApiV1TranslateResponse, Generation.SaplingTranslateError>`
- **Wire**: `POST /api/v1/translate`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1TranslateResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Generation.SaplingTranslateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"rateLimitedModel"` [429] `RateLimitedModel` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.SaplingTranslateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1TranslateRequestSaplingTranslateOneOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1TranslateRequestSaplingTranslateOneOf` | `apiV1TranslateRequestSaplingTranslateOneOfSchema` | `src/models/unions/api-v1-translate-request-sapling-translate-one-of.ts` |
| `ApiV1TranslateResponse` | `apiV1TranslateResponseSchema` | `src/models/api-v1-translate-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `RateLimitedModel` | `rateLimitedModelSchema` | `src/models/rate-limited-model.ts` |

