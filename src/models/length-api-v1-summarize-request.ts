import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Target summary size: "short" (1-2 sentences), "medium" (one paragraph, the default) or "long" (a
 * few short paragraphs).
 */
export const LengthApiV1SummarizeRequest = {
  Short: "short",
  Medium: "medium",
  Long: "long",
} as const;
export type LengthApiV1SummarizeRequest =
  | (typeof LengthApiV1SummarizeRequest)[keyof typeof LengthApiV1SummarizeRequest]
  | (string & {});

export const lengthApiV1SummarizeRequestSchema: EnumSchema<LengthApiV1SummarizeRequest> =
  s.enumOf<LengthApiV1SummarizeRequest>(LengthApiV1SummarizeRequest);
