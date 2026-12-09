import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { label2Schema, type Label2 } from "./label2.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1ProfanityResponse = {
  labels?: Label2[];
  toks?: string[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ProfanityResponseSchema: Schema<ApiV1ProfanityResponse> = s.object<ApiV1ProfanityResponse>(
  {
    labels: s.optional(s.array(s.lazy(() => label2Schema))),
    toks: s.optional(s.array(s.string())),
    usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
  },
  { additionalProperties: s.json() },
);
