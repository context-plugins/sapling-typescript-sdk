import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1SummarizeRequestSaplingSummarizeInternalSchema,
  apiV1SummarizeRequestSaplingSummarizeSchema,
  type ApiV1SummarizeRequestSaplingSummarize,
} from "../api-v1-summarize-request-sapling-summarize.js";
import {
  apiV1SummarizeRequestInternalSchema,
  apiV1SummarizeRequestSchema,
  type ApiV1SummarizeRequest,
} from "../api-v1-summarize-request.js";

export type ApiV1SummarizeRequestSaplingSummarizeOneOf =
  | ApiV1SummarizeRequest
  | ApiV1SummarizeRequestSaplingSummarize;

export const apiV1SummarizeRequestSaplingSummarizeOneOfInternalSchema: Schema<ApiV1SummarizeRequestSaplingSummarizeOneOf> =
  s.of<ApiV1SummarizeRequestSaplingSummarizeOneOf>(
    s.union([
      s.lazy(() => apiV1SummarizeRequestInternalSchema),
      s.lazy(() => apiV1SummarizeRequestSaplingSummarizeInternalSchema),
    ]),
  );

export const apiV1SummarizeRequestSaplingSummarizeOneOfSchema: Schema<ApiV1SummarizeRequestSaplingSummarizeOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1SummarizeRequestSaplingSummarizeOneOf>(
      s.union([
        s.lazy(() => apiV1SummarizeRequestSchema),
        s.lazy(() => apiV1SummarizeRequestSaplingSummarizeSchema),
      ]),
    ),
  );
