import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1ExtractRequestSaplingExtractInternalSchema,
  apiV1ExtractRequestSaplingExtractSchema,
  type ApiV1ExtractRequestSaplingExtract,
} from "../api-v1-extract-request-sapling-extract.js";
import {
  apiV1ExtractRequestInternalSchema,
  apiV1ExtractRequestSchema,
  type ApiV1ExtractRequest,
} from "../api-v1-extract-request.js";

export type ApiV1ExtractRequestSaplingExtractOneOf = ApiV1ExtractRequest | ApiV1ExtractRequestSaplingExtract;

export const apiV1ExtractRequestSaplingExtractOneOfInternalSchema: Schema<ApiV1ExtractRequestSaplingExtractOneOf> =
  s.of<ApiV1ExtractRequestSaplingExtractOneOf>(
    s.union([
      s.lazy(() => apiV1ExtractRequestInternalSchema),
      s.lazy(() => apiV1ExtractRequestSaplingExtractInternalSchema),
    ]),
  );

export const apiV1ExtractRequestSaplingExtractOneOfSchema: Schema<ApiV1ExtractRequestSaplingExtractOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1ExtractRequestSaplingExtractOneOf>(
      s.union([
        s.lazy(() => apiV1ExtractRequestSchema),
        s.lazy(() => apiV1ExtractRequestSaplingExtractSchema),
      ]),
    ),
  );
