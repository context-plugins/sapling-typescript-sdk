import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1IngestChunkTextResponse = {
  chunks?: string[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1IngestChunkTextResponseSchema: Schema<ApiV1IngestChunkTextResponse> =
  s.object<ApiV1IngestChunkTextResponse>(
    {
      chunks: s.optional(s.array(s.string())),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
