import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1ReportingApiEndpointUsageResponse = {
  data?: Record<string, unknown>;
  /** ISO timestamp, or null. */
  lastUpdated?: unknown;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ReportingApiEndpointUsageResponseSchema: Schema<ApiV1ReportingApiEndpointUsageResponse> =
  s.object<ApiV1ReportingApiEndpointUsageResponse>(
    {
      data: s.optional(s.record(s.string(), s.unknown())),
      lastUpdated: s.optional(s.unknown()),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
      _keysMap: {
        lastUpdated: "last_updated",
      },
    },
    { additionalProperties: s.json() },
  );
