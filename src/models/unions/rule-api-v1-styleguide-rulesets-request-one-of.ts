import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  ruleApiV1StyleguideRulesetsRequestInternalSchema,
  ruleApiV1StyleguideRulesetsRequestSchema,
  type RuleApiV1StyleguideRulesetsRequest,
} from "../rule-api-v1-styleguide-rulesets-request.js";

export type RuleApiV1StyleguideRulesetsRequestOneOf = string | RuleApiV1StyleguideRulesetsRequest;

export const ruleApiV1StyleguideRulesetsRequestOneOfInternalSchema: Schema<RuleApiV1StyleguideRulesetsRequestOneOf> =
  s.of<RuleApiV1StyleguideRulesetsRequestOneOf>(
    s.union([s.string(), s.lazy(() => ruleApiV1StyleguideRulesetsRequestInternalSchema)]),
  );

export const ruleApiV1StyleguideRulesetsRequestOneOfSchema: Schema<RuleApiV1StyleguideRulesetsRequestOneOf> =
  s.lazySchema(() =>
    s.of<RuleApiV1StyleguideRulesetsRequestOneOf>(
      s.union([s.string().check(s.maxLength(80)), s.lazy(() => ruleApiV1StyleguideRulesetsRequestSchema)]),
    ),
  );
