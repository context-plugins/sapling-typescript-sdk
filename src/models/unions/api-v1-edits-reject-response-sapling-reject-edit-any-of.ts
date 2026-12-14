import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1EditsRejectResponseSaplingRejectEditSchema,
  type ApiV1EditsRejectResponseSaplingRejectEdit,
} from "../api-v1-edits-reject-response-sapling-reject-edit.js";
import { errorSchema, type Error } from "../error.js";

export type ApiV1EditsRejectResponseSaplingRejectEditAnyOf =
  | Error
  | ApiV1EditsRejectResponseSaplingRejectEdit;

export const apiV1EditsRejectResponseSaplingRejectEditAnyOfSchema: Schema<ApiV1EditsRejectResponseSaplingRejectEditAnyOf> =
  s.of<ApiV1EditsRejectResponseSaplingRejectEditAnyOf>(
    s.union([s.lazy(() => errorSchema), s.lazy(() => apiV1EditsRejectResponseSaplingRejectEditSchema)]),
  );
