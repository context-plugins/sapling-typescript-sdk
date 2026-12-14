import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1SimplifyRequestSaplingSimplifyInternalSchema,
  apiV1SimplifyRequestSaplingSimplifySchema,
  type ApiV1SimplifyRequestSaplingSimplify,
} from "../api-v1-simplify-request-sapling-simplify.js";
import {
  apiV1SimplifyRequestInternalSchema,
  apiV1SimplifyRequestSchema,
  type ApiV1SimplifyRequest,
} from "../api-v1-simplify-request.js";

export type ApiV1SimplifyRequestSaplingSimplifyOneOf =
  | ApiV1SimplifyRequest
  | ApiV1SimplifyRequestSaplingSimplify;

export const apiV1SimplifyRequestSaplingSimplifyOneOfInternalSchema: Schema<ApiV1SimplifyRequestSaplingSimplifyOneOf> =
  s.of<ApiV1SimplifyRequestSaplingSimplifyOneOf>(
    s.union([
      s.lazy(() => apiV1SimplifyRequestInternalSchema),
      s.lazy(() => apiV1SimplifyRequestSaplingSimplifyInternalSchema),
    ]),
  );

export const apiV1SimplifyRequestSaplingSimplifyOneOfSchema: Schema<ApiV1SimplifyRequestSaplingSimplifyOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1SimplifyRequestSaplingSimplifyOneOf>(
      s.union([
        s.lazy(() => apiV1SimplifyRequestSchema),
        s.lazy(() => apiV1SimplifyRequestSaplingSimplifySchema),
      ]),
    ),
  );
