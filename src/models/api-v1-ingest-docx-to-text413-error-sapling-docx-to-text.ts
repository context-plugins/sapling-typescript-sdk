import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1IngestDocxToText413ErrorSaplingDocxToText = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1IngestDocxToText413ErrorSaplingDocxToTextSchema: Schema<ApiV1IngestDocxToText413ErrorSaplingDocxToText> =
  s.object<ApiV1IngestDocxToText413ErrorSaplingDocxToText>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
