import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Label1 = {
  description?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const label1Properties: s.Shape<Label1> = {
  description: s.optional(s.string()),
  name: s.optional(s.string()),
};

export const label1InternalSchema: Schema<Label1> = s.object<Label1>(label1Properties, {
  additionalProperties: s.json(),
});

export const label1Schema: Schema<Label1> = s.lazySchema(() =>
  s.object<Label1>(
    {
      ...label1Properties,
      description: s.optional(s.string().check(s.maxLength(200))),
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(50))),
    },
    { additionalProperties: s.json() },
  ),
);
