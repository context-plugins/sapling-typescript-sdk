import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleApiV1StyleguideRulesetsRequestOneOfInternalSchema,
  ruleApiV1StyleguideRulesetsRequestOneOfSchema,
  type RuleApiV1StyleguideRulesetsRequestOneOf,
} from "./unions/rule-api-v1-styleguide-rulesets-request-one-of.js";

export type ApiV1StyleguideRulesetsRequestSaplingSaveStyleRuleset = {
  /**
   * Sapling API key. Required when no "Authorization: Bearer <key>" header is sent; when both are
   * sent, the body key takes precedence over the header.
   */
  key?: string;
  name: string;
  /**
   * When true, a successful JSON-object response additionally carries "usage": {"characters": <n>}
   * — the billable character count this request submitted (0 for unbilled requests; the 2.5x
   * adjustment for logographic languages is included, so CJK requests report more than their raw
   * length). Repeat texts inside the billing deduplication window are still counted here even
   * though they are not re-charged, so the number is an upper bound on the final charge. Responses
   * whose body is not a JSON object (e.g. bare-array response formats) cannot carry the field. An
   * existing usage field (such as account/status or completion token usage) is preserved unchanged.
   *
   * @default false
   */
  returnUsage?: boolean;
  /** Rule names must be unique (case-insensitive). */
  rules: RuleApiV1StyleguideRulesetsRequestOneOf[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1StyleguideRulesetsRequestSaplingSaveStyleRulesetProperties: s.Shape<ApiV1StyleguideRulesetsRequestSaplingSaveStyleRuleset> =
  {
    key: s.optional(s.string()),
    name: s.string(),
    returnUsage: s.defaulted(s.boolean(), false),
    rules: s.array(s.lazy(() => ruleApiV1StyleguideRulesetsRequestOneOfInternalSchema)),
    _keysMap: {
      returnUsage: "return_usage",
    },
  };

export const apiV1StyleguideRulesetsRequestSaplingSaveStyleRulesetInternalSchema: Schema<ApiV1StyleguideRulesetsRequestSaplingSaveStyleRuleset> =
  s.object<ApiV1StyleguideRulesetsRequestSaplingSaveStyleRuleset>(
    apiV1StyleguideRulesetsRequestSaplingSaveStyleRulesetProperties,
    { additionalProperties: s.json() },
  );

export const apiV1StyleguideRulesetsRequestSaplingSaveStyleRulesetSchema: Schema<ApiV1StyleguideRulesetsRequestSaplingSaveStyleRuleset> =
  s.lazySchema(() =>
    s.object<ApiV1StyleguideRulesetsRequestSaplingSaveStyleRuleset>(
      {
        ...apiV1StyleguideRulesetsRequestSaplingSaveStyleRulesetProperties,
        name: s.string().check(s.minLength(1), s.maxLength(100)),
        rules: s
          .array(s.lazy(() => ruleApiV1StyleguideRulesetsRequestOneOfSchema))
          .check(s.minLength(1), s.maxLength(20)),
      },
      { additionalProperties: s.json() },
    ),
  );
