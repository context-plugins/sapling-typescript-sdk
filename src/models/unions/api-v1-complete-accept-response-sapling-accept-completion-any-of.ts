import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1CompleteAcceptResponseSaplingAcceptCompletionSchema,
  type ApiV1CompleteAcceptResponseSaplingAcceptCompletion,
} from "../api-v1-complete-accept-response-sapling-accept-completion.js";
import { errorSchema, type Error } from "../error.js";

export type ApiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOf =
  | Error
  | ApiV1CompleteAcceptResponseSaplingAcceptCompletion;

export const apiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOfSchema: Schema<ApiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOf> =
  s.of<ApiV1CompleteAcceptResponseSaplingAcceptCompletionAnyOf>(
    s.union([
      s.lazy(() => errorSchema),
      s.lazy(() => apiV1CompleteAcceptResponseSaplingAcceptCompletionSchema),
    ]),
  );
