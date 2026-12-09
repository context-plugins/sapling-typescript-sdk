import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { rule3InternalSchema, rule3Schema, type Rule3 } from "../rule3.js";

export type RuleApiV1StyleguideRulesetsRequest1 = string | Rule3;

export const ruleApiV1StyleguideRulesetsRequest1InternalSchema: Schema<RuleApiV1StyleguideRulesetsRequest1> =
  s.of<RuleApiV1StyleguideRulesetsRequest1>(s.union([s.string(), s.lazy(() => rule3InternalSchema)]));

export const ruleApiV1StyleguideRulesetsRequest1Schema: Schema<RuleApiV1StyleguideRulesetsRequest1> =
  s.lazySchema(() =>
    s.of<RuleApiV1StyleguideRulesetsRequest1>(
      s.union([s.string().check(s.maxLength(80)), s.lazy(() => rule3Schema)]),
    ),
  );
