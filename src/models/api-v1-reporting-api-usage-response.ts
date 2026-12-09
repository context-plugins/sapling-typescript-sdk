import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1ReportingApiUsageResponse = {
  byApiKey?: Record<string, unknown>;
  byEndpoint?: Record<string, unknown>;
  currency?: string;
  /** Characters per day. */
  dailyUsage?: unknown;
  endDate?: string;
  /** When usage was last aggregated. */
  lastUpdated?: unknown;
  /** Characters per month. */
  monthlyUsage?: unknown;
  startDate?: string;
  totalCharacters?: number;
  totalCostUsd?: number;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ReportingApiUsageResponseSchema: Schema<ApiV1ReportingApiUsageResponse> =
  s.object<ApiV1ReportingApiUsageResponse>(
    {
      byApiKey: s.optional(s.record(s.string(), s.unknown())),
      byEndpoint: s.optional(s.record(s.string(), s.unknown())),
      currency: s.optional(s.string()),
      dailyUsage: s.optional(s.unknown()),
      endDate: s.optional(s.string()),
      lastUpdated: s.optional(s.unknown()),
      monthlyUsage: s.optional(s.unknown()),
      startDate: s.optional(s.string()),
      totalCharacters: s.optional(s.int()),
      totalCostUsd: s.optional(s.float64()),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
      _keysMap: {
        byApiKey: "by_api_key",
        byEndpoint: "by_endpoint",
        dailyUsage: "daily_usage",
        endDate: "end_date",
        lastUpdated: "last_updated",
        monthlyUsage: "monthly_usage",
        startDate: "start_date",
        totalCharacters: "total_characters",
        totalCostUsd: "total_cost_usd",
      },
    },
    { additionalProperties: s.json() },
  );
