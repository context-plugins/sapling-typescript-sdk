import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1FileAidetect400ErrorSaplingAidetectFile = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1FileAidetect400ErrorSaplingAidetectFileSchema: Schema<ApiV1FileAidetect400ErrorSaplingAidetectFile> =
  s.object<ApiV1FileAidetect400ErrorSaplingAidetectFile>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
