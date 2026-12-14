import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PayloadTooLargeModel = {
  message?: string;
  result?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadTooLargeModelSchema: Schema<PayloadTooLargeModel> = s.object<PayloadTooLargeModel>(
  {
    message: s.optional(s.string()),
    result: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
