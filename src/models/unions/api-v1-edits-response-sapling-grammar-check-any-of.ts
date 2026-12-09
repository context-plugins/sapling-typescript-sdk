import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { errorSchema } from "../error.js";

export type ApiV1EditsResponseSaplingGrammarCheckAnyOf = unknown;

export const apiV1EditsResponseSaplingGrammarCheckAnyOfSchema: Schema<ApiV1EditsResponseSaplingGrammarCheckAnyOf> =
  s.of<ApiV1EditsResponseSaplingGrammarCheckAnyOf>(s.union([s.lazy(() => errorSchema), s.unknown()]));
