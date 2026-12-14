import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1TranslateRequestSaplingTranslateInternalSchema,
  apiV1TranslateRequestSaplingTranslateSchema,
  type ApiV1TranslateRequestSaplingTranslate,
} from "../api-v1-translate-request-sapling-translate.js";
import {
  apiV1TranslateRequestInternalSchema,
  apiV1TranslateRequestSchema,
  type ApiV1TranslateRequest,
} from "../api-v1-translate-request.js";

export type ApiV1TranslateRequestSaplingTranslateOneOf =
  | ApiV1TranslateRequest
  | ApiV1TranslateRequestSaplingTranslate;

export const apiV1TranslateRequestSaplingTranslateOneOfInternalSchema: Schema<ApiV1TranslateRequestSaplingTranslateOneOf> =
  s.of<ApiV1TranslateRequestSaplingTranslateOneOf>(
    s.union([
      s.lazy(() => apiV1TranslateRequestInternalSchema),
      s.lazy(() => apiV1TranslateRequestSaplingTranslateInternalSchema),
    ]),
  );

export const apiV1TranslateRequestSaplingTranslateOneOfSchema: Schema<ApiV1TranslateRequestSaplingTranslateOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1TranslateRequestSaplingTranslateOneOf>(
      s.union([
        s.lazy(() => apiV1TranslateRequestSchema),
        s.lazy(() => apiV1TranslateRequestSaplingTranslateSchema),
      ]),
    ),
  );
