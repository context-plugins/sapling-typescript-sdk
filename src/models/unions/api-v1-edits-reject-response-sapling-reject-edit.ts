import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { errorSchema, type Error } from "../error.js";
import { payloadTooLarge1Schema, type PayloadTooLarge1 } from "../payload-too-large1.js";

export type ApiV1EditsRejectResponseSaplingRejectEdit = Error | PayloadTooLarge1;

export const apiV1EditsRejectResponseSaplingRejectEditSchema: Schema<ApiV1EditsRejectResponseSaplingRejectEdit> =
  s.of<ApiV1EditsRejectResponseSaplingRejectEdit>(
    s.union([s.lazy(() => errorSchema), s.lazy(() => payloadTooLarge1Schema)]),
  );
