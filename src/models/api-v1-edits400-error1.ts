import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1Edits400Error1 = {
  /** Human-readable error message. */
  msg?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1Edits400Error1Schema: Schema<ApiV1Edits400Error1> = s.object<ApiV1Edits400Error1>(
  {
    msg: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
