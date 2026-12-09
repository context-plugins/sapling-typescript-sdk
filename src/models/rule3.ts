import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rule3 = {
  description?: string;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rule3Properties: s.Shape<Rule3> = {
  description: s.optional(s.string()),
  name: s.string(),
};

export const rule3InternalSchema: Schema<Rule3> = s.object<Rule3>(rule3Properties, {
  additionalProperties: s.json(),
});

export const rule3Schema: Schema<Rule3> = s.lazySchema(() =>
  s.object<Rule3>(
    {
      ...rule3Properties,
      description: s.optional(s.string().check(s.maxLength(400))),
      name: s.string().check(s.maxLength(80)),
    },
    { additionalProperties: s.json() },
  ),
);
