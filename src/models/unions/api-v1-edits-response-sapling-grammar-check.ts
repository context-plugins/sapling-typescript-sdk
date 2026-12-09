import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { apiV1EditsResponseInternalSchema, apiV1EditsResponseSchema } from "../api-v1-edits-response.js";

export type ApiV1EditsResponseSaplingGrammarCheck = unknown;

export const apiV1EditsResponseSaplingGrammarCheckInternalSchema: Schema<ApiV1EditsResponseSaplingGrammarCheck> =
  s.of<ApiV1EditsResponseSaplingGrammarCheck>(
    s.union([s.lazy(() => apiV1EditsResponseInternalSchema), s.unknown()]),
  );

export const apiV1EditsResponseSaplingGrammarCheckSchema: Schema<ApiV1EditsResponseSaplingGrammarCheck> =
  s.lazySchema(() =>
    s.of<ApiV1EditsResponseSaplingGrammarCheck>(
      s.union([s.lazy(() => apiV1EditsResponseSchema), s.unknown()]),
    ),
  );
