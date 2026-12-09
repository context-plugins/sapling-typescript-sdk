import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1ThesaurusResponse = {
  /** [similarity, term] pairs. */
  neighbors?: unknown[][];
  synonyms?: string[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ThesaurusResponseSchema: Schema<ApiV1ThesaurusResponse> = s.object<ApiV1ThesaurusResponse>(
  {
    neighbors: s.optional(s.array(s.array(s.unknown()))),
    synonyms: s.optional(s.array(s.string())),
    usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
  },
  { additionalProperties: s.json() },
);
