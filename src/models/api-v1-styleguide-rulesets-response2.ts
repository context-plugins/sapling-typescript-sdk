import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulesetSchema, type Ruleset } from "./ruleset.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1StyleguideRulesetsResponse2 = {
  created?: boolean;
  ruleset?: Ruleset;
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1StyleguideRulesetsResponse2Schema: Schema<ApiV1StyleguideRulesetsResponse2> =
  s.object<ApiV1StyleguideRulesetsResponse2>(
    {
      created: s.optional(s.boolean()),
      ruleset: s.optional(s.lazy(() => rulesetSchema)),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
