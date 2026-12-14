import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1DocxAidetect400ErrorSaplingAidetectDocx = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1DocxAidetect400ErrorSaplingAidetectDocxSchema: Schema<ApiV1DocxAidetect400ErrorSaplingAidetectDocx> =
  s.object<ApiV1DocxAidetect400ErrorSaplingAidetectDocx>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
