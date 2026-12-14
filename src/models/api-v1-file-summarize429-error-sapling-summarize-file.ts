import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1FileSummarize429ErrorSaplingSummarizeFile = {
  /** Human-readable error message. */
  msg: string;
  /**
   * Seconds until the generation budget resets (mirrors Retry-After). Absent on the upload-limiter
   * variant.
   */
  retryAfter?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1FileSummarize429ErrorSaplingSummarizeFileSchema: Schema<ApiV1FileSummarize429ErrorSaplingSummarizeFile> =
  s.object<ApiV1FileSummarize429ErrorSaplingSummarizeFile>(
    {
      msg: s.string(),
      retryAfter: s.optional(s.float64()),
      _keysMap: {
        retryAfter: "retry_after",
      },
    },
    { additionalProperties: s.json() },
  );
