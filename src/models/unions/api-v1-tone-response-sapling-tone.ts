import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { apiV1ToneResponseSchema } from "../api-v1-tone-response.js";

export type ApiV1ToneResponseSaplingTone = unknown;

export const apiV1ToneResponseSaplingToneSchema: Schema<ApiV1ToneResponseSaplingTone> =
  s.of<ApiV1ToneResponseSaplingTone>(s.union([s.lazy(() => apiV1ToneResponseSchema), s.unknown()]));
