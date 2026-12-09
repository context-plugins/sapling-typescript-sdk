import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type Field1 = {
  description?: string;
  name?: string;
  /** Hint that the field should be present; it is still reported missing rather than guessed. */
  required?: boolean;
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const field1Properties: s.Shape<Field1> = {
  description: s.optional(s.string()),
  name: s.optional(s.string()),
  required: s.optional(s.boolean()),
  type: s.optional(s.lazy(() => typeSchema)),
};

export const field1InternalSchema: Schema<Field1> = s.object<Field1>(field1Properties, {
  additionalProperties: s.json(),
});

export const field1Schema: Schema<Field1> = s.lazySchema(() =>
  s.object<Field1>(
    {
      ...field1Properties,
      description: s.optional(s.string().check(s.maxLength(200))),
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(50))),
    },
    { additionalProperties: s.json() },
  ),
);
