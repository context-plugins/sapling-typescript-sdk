import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { apiV1SentimentResponseSchema } from "../api-v1-sentiment-response.js";

export type ApiV1SentimentResponseSaplingSentiment = unknown;

export const apiV1SentimentResponseSaplingSentimentSchema: Schema<ApiV1SentimentResponseSaplingSentiment> =
  s.of<ApiV1SentimentResponseSaplingSentiment>(
    s.union([s.lazy(() => apiV1SentimentResponseSchema), s.unknown()]),
  );
