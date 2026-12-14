import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1NerRequestSaplingNerInternalSchema,
  apiV1NerRequestSaplingNerSchema,
  type ApiV1NerRequestSaplingNer,
} from "../api-v1-ner-request-sapling-ner.js";
import {
  apiV1NerRequestInternalSchema,
  apiV1NerRequestSchema,
  type ApiV1NerRequest,
} from "../api-v1-ner-request.js";

export type ApiV1NerRequestSaplingNerOneOf = ApiV1NerRequest | ApiV1NerRequestSaplingNer;

export const apiV1NerRequestSaplingNerOneOfInternalSchema: Schema<ApiV1NerRequestSaplingNerOneOf> =
  s.of<ApiV1NerRequestSaplingNerOneOf>(
    s.union([
      s.lazy(() => apiV1NerRequestInternalSchema),
      s.lazy(() => apiV1NerRequestSaplingNerInternalSchema),
    ]),
  );

export const apiV1NerRequestSaplingNerOneOfSchema: Schema<ApiV1NerRequestSaplingNerOneOf> = s.lazySchema(() =>
  s.of<ApiV1NerRequestSaplingNerOneOf>(
    s.union([s.lazy(() => apiV1NerRequestSchema), s.lazy(() => apiV1NerRequestSaplingNerSchema)]),
  ),
);
