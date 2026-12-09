import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { fieldInternalSchema, fieldSchema, type Field } from "../field.js";

export type FieldApiV1ExtractRequest = string | Field;

export const fieldApiV1ExtractRequestInternalSchema: Schema<FieldApiV1ExtractRequest> =
  s.of<FieldApiV1ExtractRequest>(s.union([s.string(), s.lazy(() => fieldInternalSchema)]));

export const fieldApiV1ExtractRequestSchema: Schema<FieldApiV1ExtractRequest> = s.lazySchema(() =>
  s.of<FieldApiV1ExtractRequest>(
    s.union([s.string().check(s.minLength(1), s.maxLength(50)), s.lazy(() => fieldSchema)]),
  ),
);
