import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  degradedVariantMmkbdiInternalSchema,
  degradedVariantMmkbdiSchema,
  type DegradedVariantMmkbdi,
} from "./degraded-variant-mmkbdi.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1SpellcheckResponse = {
  degraded?: DegradedVariantMmkbdi;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1SpellcheckResponseProperties: s.Shape<ApiV1SpellcheckResponse> = {
  degraded: s.optional(s.lazy(() => degradedVariantMmkbdiInternalSchema)),
  usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
};

export const apiV1SpellcheckResponseInternalSchema: Schema<ApiV1SpellcheckResponse> =
  s.object<ApiV1SpellcheckResponse>(apiV1SpellcheckResponseProperties, { additionalProperties: s.json() });

export const apiV1SpellcheckResponseSchema: Schema<ApiV1SpellcheckResponse> = s.lazySchema(() =>
  s.object<ApiV1SpellcheckResponse>(
    {
      ...apiV1SpellcheckResponseProperties,
      degraded: s.optional(s.lazy(() => degradedVariantMmkbdiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
