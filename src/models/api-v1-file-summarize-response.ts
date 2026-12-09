import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentSchema, type Document } from "./document.js";
import { lengthSchema, type Length } from "./length.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1FileSummarizeResponse = {
  document?: Document;
  keyPoints?: string[];
  length?: Length;
  /** Same as `summary` (legacy key). */
  result?: string;
  summary?: string;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1FileSummarizeResponseSchema: Schema<ApiV1FileSummarizeResponse> =
  s.object<ApiV1FileSummarizeResponse>(
    {
      document: s.optional(s.lazy(() => documentSchema)),
      keyPoints: s.optional(s.array(s.string())),
      length: s.optional(s.lazy(() => lengthSchema)),
      result: s.optional(s.string()),
      summary: s.optional(s.string()),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
      _keysMap: {
        keyPoints: "key_points",
      },
    },
    { additionalProperties: s.json() },
  );
