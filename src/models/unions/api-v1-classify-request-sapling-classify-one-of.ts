import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1ClassifyRequestSaplingClassifyInternalSchema,
  apiV1ClassifyRequestSaplingClassifySchema,
  type ApiV1ClassifyRequestSaplingClassify,
} from "../api-v1-classify-request-sapling-classify.js";
import {
  apiV1ClassifyRequestInternalSchema,
  apiV1ClassifyRequestSchema,
  type ApiV1ClassifyRequest,
} from "../api-v1-classify-request.js";

export type ApiV1ClassifyRequestSaplingClassifyOneOf =
  | ApiV1ClassifyRequest
  | ApiV1ClassifyRequestSaplingClassify;

export const apiV1ClassifyRequestSaplingClassifyOneOfInternalSchema: Schema<ApiV1ClassifyRequestSaplingClassifyOneOf> =
  s.of<ApiV1ClassifyRequestSaplingClassifyOneOf>(
    s.union([
      s.lazy(() => apiV1ClassifyRequestInternalSchema),
      s.lazy(() => apiV1ClassifyRequestSaplingClassifyInternalSchema),
    ]),
  );

export const apiV1ClassifyRequestSaplingClassifyOneOfSchema: Schema<ApiV1ClassifyRequestSaplingClassifyOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1ClassifyRequestSaplingClassifyOneOf>(
      s.union([
        s.lazy(() => apiV1ClassifyRequestSchema),
        s.lazy(() => apiV1ClassifyRequestSaplingClassifySchema),
      ]),
    ),
  );
