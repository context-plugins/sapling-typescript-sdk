import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { errorSchema, type Error } from "../error.js";
import { payloadTooLarge1Schema, type PayloadTooLarge1 } from "../payload-too-large1.js";

export type ApiV1CompleteAcceptResponseSaplingAcceptCompletion = Error | PayloadTooLarge1;

export const apiV1CompleteAcceptResponseSaplingAcceptCompletionSchema: Schema<ApiV1CompleteAcceptResponseSaplingAcceptCompletion> =
  s.of<ApiV1CompleteAcceptResponseSaplingAcceptCompletion>(
    s.union([s.lazy(() => errorSchema), s.lazy(() => payloadTooLarge1Schema)]),
  );
