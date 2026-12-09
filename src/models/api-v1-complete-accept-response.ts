import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { result1Schema, type Result1 } from "./result1.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1CompleteAcceptResponse = {
  result?: Result1;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1CompleteAcceptResponseSchema: Schema<ApiV1CompleteAcceptResponse> =
  s.object<ApiV1CompleteAcceptResponse>(
    {
      result: s.optional(s.lazy(() => result1Schema)),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
