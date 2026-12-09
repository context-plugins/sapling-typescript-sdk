import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsageVariantQtdtqd = {
  characters?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageVariantQtdtqdSchema: Schema<UsageVariantQtdtqd> = s.object<UsageVariantQtdtqd>(
  {
    characters: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
