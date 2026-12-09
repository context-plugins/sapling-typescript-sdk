import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { apiV1SentimentResponseSchema } from "../api-v1-sentiment-response.js";

export type ApiV1CompleteResponse = unknown;

export const apiV1CompleteResponseSchema: Schema<ApiV1CompleteResponse> = s.of<ApiV1CompleteResponse>(
  s.union([s.lazy(() => apiV1SentimentResponseSchema), s.unknown()]),
);
