import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { labelInternalSchema, labelSchema, type Label } from "../label.js";

export type LabelApiV1ClassifyRequest = string | Label;

export const labelApiV1ClassifyRequestInternalSchema: Schema<LabelApiV1ClassifyRequest> =
  s.of<LabelApiV1ClassifyRequest>(s.union([s.string(), s.lazy(() => labelInternalSchema)]));

export const labelApiV1ClassifyRequestSchema: Schema<LabelApiV1ClassifyRequest> = s.lazySchema(() =>
  s.of<LabelApiV1ClassifyRequest>(
    s.union([s.string().check(s.minLength(1), s.maxLength(50)), s.lazy(() => labelSchema)]),
  ),
);
