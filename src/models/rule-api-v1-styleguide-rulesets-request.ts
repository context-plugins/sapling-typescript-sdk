import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleApiV1StyleguideRulesetsRequest = {
  description?: string;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleApiV1StyleguideRulesetsRequestProperties: s.Shape<RuleApiV1StyleguideRulesetsRequest> = {
  description: s.optional(s.string()),
  name: s.string(),
};

export const ruleApiV1StyleguideRulesetsRequestInternalSchema: Schema<RuleApiV1StyleguideRulesetsRequest> =
  s.object<RuleApiV1StyleguideRulesetsRequest>(ruleApiV1StyleguideRulesetsRequestProperties, {
    additionalProperties: s.json(),
  });

export const ruleApiV1StyleguideRulesetsRequestSchema: Schema<RuleApiV1StyleguideRulesetsRequest> =
  s.lazySchema(() =>
    s.object<RuleApiV1StyleguideRulesetsRequest>(
      {
        ...ruleApiV1StyleguideRulesetsRequestProperties,
        description: s.optional(s.string().check(s.maxLength(400))),
        name: s.string().check(s.maxLength(80)),
      },
      { additionalProperties: s.json() },
    ),
  );
