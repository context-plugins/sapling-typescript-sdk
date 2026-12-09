import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { result11Schema, type Result11 } from "./result11.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1ParaphraseResponse = {
  results?: Result11[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ParaphraseResponseSchema: Schema<ApiV1ParaphraseResponse> =
  s.object<ApiV1ParaphraseResponse>(
    {
      results: s.optional(s.array(s.lazy(() => result11Schema))),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
