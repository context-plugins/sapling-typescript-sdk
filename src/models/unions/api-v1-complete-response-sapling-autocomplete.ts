import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { apiV1CompleteResponseSchema } from "../api-v1-complete-response.js";

export type ApiV1CompleteResponseSaplingAutocomplete = unknown;

export const apiV1CompleteResponseSaplingAutocompleteSchema: Schema<ApiV1CompleteResponseSaplingAutocomplete> =
  s.of<ApiV1CompleteResponseSaplingAutocomplete>(
    s.union([s.lazy(() => apiV1CompleteResponseSchema), s.unknown()]),
  );
