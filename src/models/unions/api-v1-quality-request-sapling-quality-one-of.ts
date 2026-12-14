import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1QualityRequestSaplingQualityInternalSchema,
  apiV1QualityRequestSaplingQualitySchema,
  type ApiV1QualityRequestSaplingQuality,
} from "../api-v1-quality-request-sapling-quality.js";
import {
  apiV1QualityRequestInternalSchema,
  apiV1QualityRequestSchema,
  type ApiV1QualityRequest,
} from "../api-v1-quality-request.js";

export type ApiV1QualityRequestSaplingQualityOneOf = ApiV1QualityRequest | ApiV1QualityRequestSaplingQuality;

export const apiV1QualityRequestSaplingQualityOneOfInternalSchema: Schema<ApiV1QualityRequestSaplingQualityOneOf> =
  s.of<ApiV1QualityRequestSaplingQualityOneOf>(
    s.union([
      s.lazy(() => apiV1QualityRequestInternalSchema),
      s.lazy(() => apiV1QualityRequestSaplingQualityInternalSchema),
    ]),
  );

export const apiV1QualityRequestSaplingQualityOneOfSchema: Schema<ApiV1QualityRequestSaplingQualityOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1QualityRequestSaplingQualityOneOf>(
      s.union([
        s.lazy(() => apiV1QualityRequestSchema),
        s.lazy(() => apiV1QualityRequestSaplingQualitySchema),
      ]),
    ),
  );
