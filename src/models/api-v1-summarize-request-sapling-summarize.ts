import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lengthApiV1SummarizeRequestSchema,
  type LengthApiV1SummarizeRequest,
} from "./length-api-v1-summarize-request.js";

export type ApiV1SummarizeRequestSaplingSummarize = {
  /**
   * Sapling API key. Required when no "Authorization: Bearer <key>" header is sent; when both are
   * sent, the body key takes precedence over the header.
   */
  key?: string;
  /**
   * Target summary size: "short" (1-2 sentences), "medium" (one paragraph, the default) or "long"
   * (a few short paragraphs).
   */
  length?: LengthApiV1SummarizeRequest;
  /**
   * When true, a successful JSON-object response additionally carries "usage": {"characters": <n>}
   * — the billable character count this request submitted (0 for unbilled requests; the 2.5x
   * adjustment for logographic languages is included, so CJK requests report more than their raw
   * length). Repeat texts inside the billing deduplication window are still counted here even
   * though they are not re-charged, so the number is an upper bound on the final charge. Responses
   * whose body is not a JSON object (e.g. bare-array response formats) cannot carry the field. An
   * existing usage field (such as account/status or completion token usage) is preserved unchanged.
   *
   * @default false
   */
  returnUsage?: boolean;
  /** The text to process. Plain text or HTML (tags are handled server-side). */
  text?: string;
  /**
   * Batch form: 1 to 10 texts, each processed with the same options as a single request. Send
   * exactly one of `text` or `texts`; the response is then {"results": [...]}, one single-text
   * response per input text in input order. Size limits are on the endpoint's docs page -- most cap
   * the combined length of all items at the single-text limit.
   */
  texts: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1SummarizeRequestSaplingSummarizeProperties: s.Shape<ApiV1SummarizeRequestSaplingSummarize> = {
  key: s.optional(s.string()),
  length: s.optional(s.lazy(() => lengthApiV1SummarizeRequestSchema)),
  returnUsage: s.defaulted(s.boolean(), false),
  text: s.optional(s.string()),
  texts: s.array(s.string()),
  _keysMap: {
    returnUsage: "return_usage",
  },
};

export const apiV1SummarizeRequestSaplingSummarizeInternalSchema: Schema<ApiV1SummarizeRequestSaplingSummarize> =
  s.object<ApiV1SummarizeRequestSaplingSummarize>(apiV1SummarizeRequestSaplingSummarizeProperties, {
    additionalProperties: s.json(),
  });

export const apiV1SummarizeRequestSaplingSummarizeSchema: Schema<ApiV1SummarizeRequestSaplingSummarize> =
  s.lazySchema(() =>
    s.object<ApiV1SummarizeRequestSaplingSummarize>(
      {
        ...apiV1SummarizeRequestSaplingSummarizeProperties,
        texts: s.array(s.string()).check(s.minLength(1), s.maxLength(10)),
      },
      { additionalProperties: s.json() },
    ),
  );
