import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  degradedVariantMmkbdiInternalSchema,
  degradedVariantMmkbdiSchema,
  type DegradedVariantMmkbdi,
} from "./degraded-variant-mmkbdi.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1EditsResponse = {
  degraded?: DegradedVariantMmkbdi;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1EditsResponseProperties: s.Shape<ApiV1EditsResponse> = {
  degraded: s.optional(s.lazy(() => degradedVariantMmkbdiInternalSchema)),
  usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
};

export const apiV1EditsResponseInternalSchema: Schema<ApiV1EditsResponse> = s.object<ApiV1EditsResponse>(
  apiV1EditsResponseProperties,
  { additionalProperties: s.json() },
);

export const apiV1EditsResponseSchema: Schema<ApiV1EditsResponse> = s.lazySchema(() =>
  s.object<ApiV1EditsResponse>(
    {
      ...apiV1EditsResponseProperties,
      degraded: s.optional(s.lazy(() => degradedVariantMmkbdiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
