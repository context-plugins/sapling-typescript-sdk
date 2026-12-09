import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { ruleInternalSchema, ruleSchema, type Rule } from "../rule.js";

export type RuleApiV1StyleguideRequest = string | Rule;

export const ruleApiV1StyleguideRequestInternalSchema: Schema<RuleApiV1StyleguideRequest> =
  s.of<RuleApiV1StyleguideRequest>(s.union([s.string(), s.lazy(() => ruleInternalSchema)]));

export const ruleApiV1StyleguideRequestSchema: Schema<RuleApiV1StyleguideRequest> = s.lazySchema(() =>
  s.of<RuleApiV1StyleguideRequest>(
    s.union([s.string().check(s.minLength(1), s.maxLength(80)), s.lazy(() => ruleSchema)]),
  ),
);
