import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulesetSchema, type Ruleset } from "./ruleset.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1StyleguideRulesetsResponse1 = {
  rulesets?: Ruleset[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1StyleguideRulesetsResponse1Schema: Schema<ApiV1StyleguideRulesetsResponse1> =
  s.object<ApiV1StyleguideRulesetsResponse1>(
    {
      rulesets: s.optional(s.array(s.lazy(() => rulesetSchema))),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
    },
    { additionalProperties: s.json() },
  );
