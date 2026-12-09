import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type DegradedVariantMmkbdi = {
  reason: Reason;
  sentencesDegraded: number;
  sentencesTotal: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const degradedVariantMmkbdiProperties: s.Shape<DegradedVariantMmkbdi> = {
  reason: reasonSchema,
  sentencesDegraded: s.int(),
  sentencesTotal: s.int(),
  _keysMap: {
    sentencesDegraded: "sentences_degraded",
    sentencesTotal: "sentences_total",
  },
};

export const degradedVariantMmkbdiInternalSchema: Schema<DegradedVariantMmkbdi> =
  s.object<DegradedVariantMmkbdi>(degradedVariantMmkbdiProperties, { additionalProperties: s.json() });

export const degradedVariantMmkbdiSchema: Schema<DegradedVariantMmkbdi> = s.lazySchema(() =>
  s.object<DegradedVariantMmkbdi>(
    {
      ...degradedVariantMmkbdiProperties,
      sentencesDegraded: s.int().check(s.gte(1)),
      sentencesTotal: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
