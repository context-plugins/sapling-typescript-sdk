import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1SafetyRequestSaplingSafetyInternalSchema,
  apiV1SafetyRequestSaplingSafetySchema,
  type ApiV1SafetyRequestSaplingSafety,
} from "../api-v1-safety-request-sapling-safety.js";
import {
  apiV1SafetyRequestInternalSchema,
  apiV1SafetyRequestSchema,
  type ApiV1SafetyRequest,
} from "../api-v1-safety-request.js";

export type ApiV1SafetyRequestSaplingSafetyOneOf = ApiV1SafetyRequest | ApiV1SafetyRequestSaplingSafety;

export const apiV1SafetyRequestSaplingSafetyOneOfInternalSchema: Schema<ApiV1SafetyRequestSaplingSafetyOneOf> =
  s.of<ApiV1SafetyRequestSaplingSafetyOneOf>(
    s.union([
      s.lazy(() => apiV1SafetyRequestInternalSchema),
      s.lazy(() => apiV1SafetyRequestSaplingSafetyInternalSchema),
    ]),
  );

export const apiV1SafetyRequestSaplingSafetyOneOfSchema: Schema<ApiV1SafetyRequestSaplingSafetyOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1SafetyRequestSaplingSafetyOneOf>(
      s.union([s.lazy(() => apiV1SafetyRequestSchema), s.lazy(() => apiV1SafetyRequestSaplingSafetySchema)]),
    ),
  );
