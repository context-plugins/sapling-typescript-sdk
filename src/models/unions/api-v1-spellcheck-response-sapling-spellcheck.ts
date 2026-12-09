import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1SpellcheckResponseInternalSchema,
  apiV1SpellcheckResponseSchema,
} from "../api-v1-spellcheck-response.js";

export type ApiV1SpellcheckResponseSaplingSpellcheck = unknown;

export const apiV1SpellcheckResponseSaplingSpellcheckInternalSchema: Schema<ApiV1SpellcheckResponseSaplingSpellcheck> =
  s.of<ApiV1SpellcheckResponseSaplingSpellcheck>(
    s.union([s.lazy(() => apiV1SpellcheckResponseInternalSchema), s.unknown()]),
  );

export const apiV1SpellcheckResponseSaplingSpellcheckSchema: Schema<ApiV1SpellcheckResponseSaplingSpellcheck> =
  s.lazySchema(() =>
    s.of<ApiV1SpellcheckResponseSaplingSpellcheck>(
      s.union([s.lazy(() => apiV1SpellcheckResponseSchema), s.unknown()]),
    ),
  );
