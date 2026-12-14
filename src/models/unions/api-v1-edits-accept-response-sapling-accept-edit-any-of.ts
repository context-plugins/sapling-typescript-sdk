import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1EditsAcceptResponseSaplingAcceptEditSchema,
  type ApiV1EditsAcceptResponseSaplingAcceptEdit,
} from "../api-v1-edits-accept-response-sapling-accept-edit.js";
import { errorSchema, type Error } from "../error.js";

export type ApiV1EditsAcceptResponseSaplingAcceptEditAnyOf =
  | Error
  | ApiV1EditsAcceptResponseSaplingAcceptEdit;

export const apiV1EditsAcceptResponseSaplingAcceptEditAnyOfSchema: Schema<ApiV1EditsAcceptResponseSaplingAcceptEditAnyOf> =
  s.of<ApiV1EditsAcceptResponseSaplingAcceptEditAnyOf>(
    s.union([s.lazy(() => errorSchema), s.lazy(() => apiV1EditsAcceptResponseSaplingAcceptEditSchema)]),
  );
