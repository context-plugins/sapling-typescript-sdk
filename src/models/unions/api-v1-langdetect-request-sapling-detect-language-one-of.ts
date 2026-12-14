import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1LangdetectRequestSaplingDetectLanguageInternalSchema,
  apiV1LangdetectRequestSaplingDetectLanguageSchema,
  type ApiV1LangdetectRequestSaplingDetectLanguage,
} from "../api-v1-langdetect-request-sapling-detect-language.js";
import {
  apiV1LangdetectRequestInternalSchema,
  apiV1LangdetectRequestSchema,
  type ApiV1LangdetectRequest,
} from "../api-v1-langdetect-request.js";

export type ApiV1LangdetectRequestSaplingDetectLanguageOneOf =
  | ApiV1LangdetectRequest
  | ApiV1LangdetectRequestSaplingDetectLanguage;

export const apiV1LangdetectRequestSaplingDetectLanguageOneOfInternalSchema: Schema<ApiV1LangdetectRequestSaplingDetectLanguageOneOf> =
  s.of<ApiV1LangdetectRequestSaplingDetectLanguageOneOf>(
    s.union([
      s.lazy(() => apiV1LangdetectRequestInternalSchema),
      s.lazy(() => apiV1LangdetectRequestSaplingDetectLanguageInternalSchema),
    ]),
  );

export const apiV1LangdetectRequestSaplingDetectLanguageOneOfSchema: Schema<ApiV1LangdetectRequestSaplingDetectLanguageOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1LangdetectRequestSaplingDetectLanguageOneOf>(
      s.union([
        s.lazy(() => apiV1LangdetectRequestSchema),
        s.lazy(() => apiV1LangdetectRequestSaplingDetectLanguageSchema),
      ]),
    ),
  );
