import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeUsersSchema, type ActiveUsers } from "./active-users.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1ReportingApiUserActivityResponse = {
  activeUsers?: ActiveUsers;
  editsAccepted?: number;
  editsIgnored?: number;
  editsShown?: number;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ReportingApiUserActivityResponseSchema: Schema<ApiV1ReportingApiUserActivityResponse> =
  s.object<ApiV1ReportingApiUserActivityResponse>(
    {
      activeUsers: s.optional(s.lazy(() => activeUsersSchema)),
      editsAccepted: s.optional(s.int()),
      editsIgnored: s.optional(s.int()),
      editsShown: s.optional(s.int()),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
      _keysMap: {
        activeUsers: "active_users",
        editsAccepted: "edits_accepted",
        editsIgnored: "edits_ignored",
        editsShown: "edits_shown",
      },
    },
    { additionalProperties: s.json() },
  );
