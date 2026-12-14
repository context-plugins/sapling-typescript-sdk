import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV1EditsAcceptResponseSaplingAcceptEdit = {
  message?: string;
  result?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1EditsAcceptResponseSaplingAcceptEditSchema: Schema<ApiV1EditsAcceptResponseSaplingAcceptEdit> =
  s.object<ApiV1EditsAcceptResponseSaplingAcceptEdit>(
    {
      message: s.optional(s.string()),
      result: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
