import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1StatisticsResponse = {
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1StatisticsResponseSchema: Schema<ApiV1StatisticsResponse> =
  s.object<ApiV1StatisticsResponse>(
    {
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
