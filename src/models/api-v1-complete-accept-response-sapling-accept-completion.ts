import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1CompleteAcceptResponseSaplingAcceptCompletion = {
  message?: string;
  result?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1CompleteAcceptResponseSaplingAcceptCompletionSchema: Schema<ApiV1CompleteAcceptResponseSaplingAcceptCompletion> =
  s.object<ApiV1CompleteAcceptResponseSaplingAcceptCompletion>(
    {
      message: s.optional(s.string()),
      result: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
