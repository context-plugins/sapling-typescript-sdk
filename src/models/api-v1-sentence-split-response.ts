import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultWithHashSchema, type ResultWithHash } from "./result-with-hash.js";
import { usageSchema, type Usage } from "./usage.js";

export type ApiV1SentenceSplitResponse = {
  results?: ResultWithHash[];
  /**
   * Present only when the request sent return_usage: true. characters is the billable character
   * count the request submitted; see the return_usage request field for the exact semantics.
   */
  usage?: Usage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1SentenceSplitResponseSchema: Schema<ApiV1SentenceSplitResponse> =
  s.object<ApiV1SentenceSplitResponse>(
    {
      results: s.optional(s.array(s.lazy(() => resultWithHashSchema))),
      usage: s.optional(s.lazy(() => usageSchema)),
    },
    { additionalProperties: s.json() },
  );
