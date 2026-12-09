import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1StyleguideResponse = {
  /**
   * Present only for a batch (`texts`) request: one entry per input text, in input order, each
   * shaped exactly like the single-text response.
   */
  results?: Record<string, unknown>[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1StyleguideResponseSchema: Schema<ApiV1StyleguideResponse> =
  s.object<ApiV1StyleguideResponse>(
    {
      results: s.optional(s.array(s.record(s.string(), s.unknown()))),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
