import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentSchema, type Document } from "./document.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1FileExtractResponse = {
  data?: Record<string, unknown>;
  document?: Document;
  fields?: Record<string, unknown>[];
  missing?: string[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1FileExtractResponseSchema: Schema<ApiV1FileExtractResponse> =
  s.object<ApiV1FileExtractResponse>(
    {
      data: s.optional(s.record(s.string(), s.unknown())),
      document: s.optional(s.lazy(() => documentSchema)),
      fields: s.optional(s.array(s.record(s.string(), s.unknown()))),
      missing: s.optional(s.array(s.string())),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
