import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1AidetectRequestSaplingAiDetectInternalSchema,
  apiV1AidetectRequestSaplingAiDetectSchema,
  type ApiV1AidetectRequestSaplingAiDetect,
} from "../api-v1-aidetect-request-sapling-ai-detect.js";
import {
  apiV1AidetectRequestInternalSchema,
  apiV1AidetectRequestSchema,
  type ApiV1AidetectRequest,
} from "../api-v1-aidetect-request.js";

export type ApiV1AidetectRequestSaplingAiDetectOneOf =
  | ApiV1AidetectRequest
  | ApiV1AidetectRequestSaplingAiDetect;

export const apiV1AidetectRequestSaplingAiDetectOneOfInternalSchema: Schema<ApiV1AidetectRequestSaplingAiDetectOneOf> =
  s.of<ApiV1AidetectRequestSaplingAiDetectOneOf>(
    s.union([
      s.lazy(() => apiV1AidetectRequestInternalSchema),
      s.lazy(() => apiV1AidetectRequestSaplingAiDetectInternalSchema),
    ]),
  );

export const apiV1AidetectRequestSaplingAiDetectOneOfSchema: Schema<ApiV1AidetectRequestSaplingAiDetectOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1AidetectRequestSaplingAiDetectOneOf>(
      s.union([
        s.lazy(() => apiV1AidetectRequestSchema),
        s.lazy(() => apiV1AidetectRequestSaplingAiDetectSchema),
      ]),
    ),
  );
