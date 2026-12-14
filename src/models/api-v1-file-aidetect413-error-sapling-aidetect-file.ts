import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1FileAidetect413ErrorSaplingAidetectFile = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1FileAidetect413ErrorSaplingAidetectFileSchema: Schema<ApiV1FileAidetect413ErrorSaplingAidetectFile> =
  s.object<ApiV1FileAidetect413ErrorSaplingAidetectFile>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
