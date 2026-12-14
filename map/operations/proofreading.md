<!-- Generated file — do not edit; regenerated with the SDK. -->

# Proofreading — operations

Accessor: `client.proofreading` · Source: `src/resources/proofreading.ts` · 13 operations · Request and error types: namespace `Proofreading`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `sapling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### saplingAcceptEdit

- **Signature**: `saplingAcceptEdit(request: Proofreading.SaplingAcceptEditRequest, options?: RequestOptions): ApiPromise<ApiV1EditsAcceptResponse, Proofreading.SaplingAcceptEditError>`
- **Wire**: `POST /api/v1/edits/{edit_hash}/accept`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1EditsAcceptResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingAcceptEditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV1EditsAcceptResponseSaplingAcceptEditAnyOf"` [400] `ApiV1EditsAcceptResponseSaplingAcceptEditAnyOf` · `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingAcceptEditRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `editHash` | `path` | `edit_hash` | `string` | yes |
| `body` | `body` | — | `ApiV1EditsAcceptRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1EditsAcceptRequest` | `apiV1EditsAcceptRequestSchema` | `src/models/api-v1-edits-accept-request.ts` |
| `ApiV1EditsAcceptResponse` | `apiV1EditsAcceptResponseSchema` | `src/models/api-v1-edits-accept-response.ts` |
| `ApiV1EditsAcceptResponseSaplingAcceptEditAnyOf` | `apiV1EditsAcceptResponseSaplingAcceptEditAnyOfSchema` | `src/models/unions/api-v1-edits-accept-response-sapling-accept-edit-any-of.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |

### saplingAddCustomFilter

- **Signature**: `saplingAddCustomFilter(request: Proofreading.SaplingAddCustomFilterRequest, options?: RequestOptions): ApiPromise<ApiV1CustomFilterResponseSaplingAddCustomFilter, Proofreading.SaplingAddCustomFilterError>`
- **Wire**: `POST /api/v1/custom_filter`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CustomFilterResponseSaplingAddCustomFilter`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingAddCustomFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingAddCustomFilterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1CustomFilterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CustomFilterRequest` | `apiV1CustomFilterRequestSchema` | `src/models/api-v1-custom-filter-request.ts` |
| `ApiV1CustomFilterResponseSaplingAddCustomFilter` | `apiV1CustomFilterResponseSaplingAddCustomFilterSchema` | `src/models/api-v1-custom-filter-response-sapling-add-custom-filter.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |

### saplingAddCustomMapping

- **Signature**: `saplingAddCustomMapping(request: Proofreading.SaplingAddCustomMappingRequest, options?: RequestOptions): ApiPromise<ApiV1CustomMappingResponseSaplingAddCustomMapping, Proofreading.SaplingAddCustomMappingError>`
- **Wire**: `POST /api/v1/custom_mapping`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1CustomMappingResponseSaplingAddCustomMapping`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingAddCustomMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingAddCustomMappingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1CustomMappingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CustomMappingRequest` | `apiV1CustomMappingRequestSchema` | `src/models/api-v1-custom-mapping-request.ts` |
| `ApiV1CustomMappingResponseSaplingAddCustomMapping` | `apiV1CustomMappingResponseSaplingAddCustomMappingSchema` | `src/models/api-v1-custom-mapping-response-sapling-add-custom-mapping.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |

### saplingAddDictionaryEntry

- **Signature**: `saplingAddDictionaryEntry(request: Proofreading.SaplingAddDictionaryEntryRequest, options?: RequestOptions): ApiPromise<ApiV1DictionaryResponseSaplingAddDictionaryEntry, Proofreading.SaplingAddDictionaryEntryError>`
- **Wire**: `POST /api/v1/dictionary`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1DictionaryResponseSaplingAddDictionaryEntry`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingAddDictionaryEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingAddDictionaryEntryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1DictionaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1DictionaryRequest` | `apiV1DictionaryRequestSchema` | `src/models/api-v1-dictionary-request.ts` |
| `ApiV1DictionaryResponseSaplingAddDictionaryEntry` | `apiV1DictionaryResponseSaplingAddDictionaryEntrySchema` | `src/models/api-v1-dictionary-response-sapling-add-dictionary-entry.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |

### saplingDeleteCustomFilter

- **Signature**: `saplingDeleteCustomFilter(request: Proofreading.SaplingDeleteCustomFilterRequest, options?: RequestOptions): ApiPromise<undefined, Proofreading.SaplingDeleteCustomFilterError>`
- **Wire**: `DELETE /api/v1/custom_filter/{filter_id}`
- **Auth**: any of `bearerAuth`, `apiKeyQuery` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingDeleteCustomFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingDeleteCustomFilterRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `filterId` | `path` | `filter_id` | `string` | yes | — |
| `returnUsage` | `query` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |

### saplingDeleteCustomMapping

- **Signature**: `saplingDeleteCustomMapping(request: Proofreading.SaplingDeleteCustomMappingRequest, options?: RequestOptions): ApiPromise<undefined, Proofreading.SaplingDeleteCustomMappingError>`
- **Wire**: `DELETE /api/v1/custom_mapping/{mapping_id}`
- **Auth**: any of `bearerAuth`, `apiKeyQuery` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingDeleteCustomMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingDeleteCustomMappingRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `mappingId` | `path` | `mapping_id` | `string` | yes | — |
| `returnUsage` | `query` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |

### saplingDeleteDictionaryEntry

- **Signature**: `saplingDeleteDictionaryEntry(request: Proofreading.SaplingDeleteDictionaryEntryRequest, options?: RequestOptions): ApiPromise<undefined, Proofreading.SaplingDeleteDictionaryEntryError>`
- **Wire**: `DELETE /api/v1/dictionary/{entry_id}`
- **Auth**: any of `bearerAuth`, `apiKeyQuery` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingDeleteDictionaryEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingDeleteDictionaryEntryRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `entryId` | `path` | `entry_id` | `string` | yes | — |
| `returnUsage` | `query` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |

### saplingGrammarCheck

- **Signature**: `saplingGrammarCheck(request: Proofreading.SaplingGrammarCheckRequest, options?: RequestOptions): ApiPromise<ApiV1EditsResponseSaplingGrammarCheck, Proofreading.SaplingGrammarCheckError>`
- **Wire**: `POST /api/v1/edits`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1EditsResponseSaplingGrammarCheck`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingGrammarCheckError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV1EditsResponseSaplingGrammarCheckAnyOf"` [400] `ApiV1EditsResponseSaplingGrammarCheckAnyOf` · `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"rateLimitedModel"` [429] `RateLimitedModel` · `"error3"` [500] `Error` · `"error4"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingGrammarCheckRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1EditsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1EditsRequest` | `apiV1EditsRequestSchema` | `src/models/api-v1-edits-request.ts` |
| `ApiV1EditsResponseSaplingGrammarCheck` | `apiV1EditsResponseSaplingGrammarCheckSchema` | `src/models/unions/api-v1-edits-response-sapling-grammar-check.ts` |
| `ApiV1EditsResponseSaplingGrammarCheckAnyOf` | `apiV1EditsResponseSaplingGrammarCheckAnyOfSchema` | `src/models/unions/api-v1-edits-response-sapling-grammar-check-any-of.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `RateLimitedModel` | `rateLimitedModelSchema` | `src/models/rate-limited-model.ts` |

### saplingListCustomFilters

- **Signature**: `saplingListCustomFilters(request?: Proofreading.SaplingListCustomFiltersRequest, options?: RequestOptions): ApiPromise<ApiV1CustomFilterResponse, Proofreading.SaplingListCustomFiltersError>`
- **Wire**: `GET /api/v1/custom_filter`
- **Auth**: any of `bearerAuth`, `apiKeyQuery` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1CustomFilterResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingListCustomFiltersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingListCustomFiltersRequest` (1):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `returnUsage` | `query` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CustomFilterResponse` | `apiV1CustomFilterResponseSchema` | `src/models/api-v1-custom-filter-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |

### saplingListCustomMappings

- **Signature**: `saplingListCustomMappings(request?: Proofreading.SaplingListCustomMappingsRequest, options?: RequestOptions): ApiPromise<ApiV1CustomMappingResponse, Proofreading.SaplingListCustomMappingsError>`
- **Wire**: `GET /api/v1/custom_mapping`
- **Auth**: any of `bearerAuth`, `apiKeyQuery` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1CustomMappingResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingListCustomMappingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingListCustomMappingsRequest` (1):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `returnUsage` | `query` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1CustomMappingResponse` | `apiV1CustomMappingResponseSchema` | `src/models/api-v1-custom-mapping-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |

### saplingListDictionary

- **Signature**: `saplingListDictionary(request?: Proofreading.SaplingListDictionaryRequest, options?: RequestOptions): ApiPromise<ApiV1DictionaryResponse[], Proofreading.SaplingListDictionaryError>`
- **Wire**: `GET /api/v1/dictionary`
- **Auth**: any of `bearerAuth`, `apiKeyQuery` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1DictionaryResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingListDictionaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingListDictionaryRequest` (1):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `returnUsage` | `query` | `return_usage` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1DictionaryResponse` | `apiV1DictionaryResponseSchema` | `src/models/api-v1-dictionary-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |

### saplingRejectEdit

- **Signature**: `saplingRejectEdit(request: Proofreading.SaplingRejectEditRequest, options?: RequestOptions): ApiPromise<ApiV1EditsRejectResponse, Proofreading.SaplingRejectEditError>`
- **Wire**: `POST /api/v1/edits/{edit_hash}/reject`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1EditsRejectResponse`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingRejectEditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV1EditsRejectResponseSaplingRejectEditAnyOf"` [400] `ApiV1EditsRejectResponseSaplingRejectEditAnyOf` · `"error"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error2"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingRejectEditRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `editHash` | `path` | `edit_hash` | `string` | yes |
| `body` | `body` | — | `ApiV1EditsRejectRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1EditsRejectRequest` | `apiV1EditsRejectRequestSchema` | `src/models/api-v1-edits-reject-request.ts` |
| `ApiV1EditsRejectResponse` | `apiV1EditsRejectResponseSchema` | `src/models/api-v1-edits-reject-response.ts` |
| `ApiV1EditsRejectResponseSaplingRejectEditAnyOf` | `apiV1EditsRejectResponseSaplingRejectEditAnyOfSchema` | `src/models/unions/api-v1-edits-reject-response-sapling-reject-edit-any-of.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |

### saplingSpellcheck

- **Signature**: `saplingSpellcheck(request: Proofreading.SaplingSpellcheckRequest, options?: RequestOptions): ApiPromise<ApiV1SpellcheckResponseSaplingSpellcheck, Proofreading.SaplingSpellcheckError>`
- **Wire**: `POST /api/v1/spellcheck`
- **Auth**: any of `bearerAuth`, `oauth2`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1SpellcheckResponseSaplingSpellcheck`
- **Error**: `SaplingError` with `kind: "api"`, an instance of `Proofreading.SaplingSpellcheckError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"paymentRequiredModel"` [402] `PaymentRequiredModel` · `"error3"` [403] `Error` · `"payloadTooLargeModel"` [413] `PayloadTooLargeModel` · `"rateLimitedModel"` [429] `RateLimitedModel` · `"error4"` [500] `Error` · `"error5"` [503] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Proofreading.SaplingSpellcheckRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1SpellcheckRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1SpellcheckRequest` | `apiV1SpellcheckRequestSchema` | `src/models/api-v1-spellcheck-request.ts` |
| `ApiV1SpellcheckResponseSaplingSpellcheck` | `apiV1SpellcheckResponseSaplingSpellcheckSchema` | `src/models/unions/api-v1-spellcheck-response-sapling-spellcheck.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `PaymentRequiredModel` | `paymentRequiredModelSchema` | `src/models/payment-required-model.ts` |
| `PayloadTooLargeModel` | `payloadTooLargeModelSchema` | `src/models/payload-too-large-model.ts` |
| `RateLimitedModel` | `rateLimitedModelSchema` | `src/models/rate-limited-model.ts` |

