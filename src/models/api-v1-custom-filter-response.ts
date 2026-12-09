import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customFilterSchema, type CustomFilter } from "./custom-filter.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1CustomFilterResponse = {
  customFilters?: CustomFilter[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1CustomFilterResponseSchema: Schema<ApiV1CustomFilterResponse> =
  s.object<ApiV1CustomFilterResponse>(
    {
      customFilters: s.optional(s.array(s.lazy(() => customFilterSchema))),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
      _keysMap: {
        customFilters: "custom_filters",
      },
    },
    { additionalProperties: s.json() },
  );
