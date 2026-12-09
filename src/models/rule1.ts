import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rule1 = {
  description?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rule1Properties: s.Shape<Rule1> = {
  description: s.optional(s.string()),
  name: s.optional(s.string()),
};

export const rule1InternalSchema: Schema<Rule1> = s.object<Rule1>(rule1Properties, {
  additionalProperties: s.json(),
});

export const rule1Schema: Schema<Rule1> = s.lazySchema(() =>
  s.object<Rule1>(
    {
      ...rule1Properties,
      description: s.optional(s.string().check(s.maxLength(400))),
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(80))),
    },
    { additionalProperties: s.json() },
  ),
);
