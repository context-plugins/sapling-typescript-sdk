import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1FileExtract413ErrorSaplingExtractFile = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1FileExtract413ErrorSaplingExtractFileSchema: Schema<ApiV1FileExtract413ErrorSaplingExtractFile> =
  s.object<ApiV1FileExtract413ErrorSaplingExtractFile>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
