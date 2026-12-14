import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1InclusiveRequestSaplingInclusiveInternalSchema,
  apiV1InclusiveRequestSaplingInclusiveSchema,
  type ApiV1InclusiveRequestSaplingInclusive,
} from "../api-v1-inclusive-request-sapling-inclusive.js";
import {
  apiV1InclusiveRequestInternalSchema,
  apiV1InclusiveRequestSchema,
  type ApiV1InclusiveRequest,
} from "../api-v1-inclusive-request.js";

export type ApiV1InclusiveRequestSaplingInclusiveOneOf =
  | ApiV1InclusiveRequest
  | ApiV1InclusiveRequestSaplingInclusive;

export const apiV1InclusiveRequestSaplingInclusiveOneOfInternalSchema: Schema<ApiV1InclusiveRequestSaplingInclusiveOneOf> =
  s.of<ApiV1InclusiveRequestSaplingInclusiveOneOf>(
    s.union([
      s.lazy(() => apiV1InclusiveRequestInternalSchema),
      s.lazy(() => apiV1InclusiveRequestSaplingInclusiveInternalSchema),
    ]),
  );

export const apiV1InclusiveRequestSaplingInclusiveOneOfSchema: Schema<ApiV1InclusiveRequestSaplingInclusiveOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1InclusiveRequestSaplingInclusiveOneOf>(
      s.union([
        s.lazy(() => apiV1InclusiveRequestSchema),
        s.lazy(() => apiV1InclusiveRequestSaplingInclusiveSchema),
      ]),
    ),
  );
