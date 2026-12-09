import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1ToneResponse = {
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ToneResponseSchema: Schema<ApiV1ToneResponse> = s.object<ApiV1ToneResponse>(
  {
    usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
  },
  { additionalProperties: s.json() },
);
