import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  apiV1StyleguideRequestSaplingStyleguideWithOptionalTextInternalSchema,
  apiV1StyleguideRequestSaplingStyleguideWithOptionalTextSchema,
  type ApiV1StyleguideRequestSaplingStyleguideWithOptionalText,
} from "../api-v1-styleguide-request-sapling-styleguide-with-optional-text.js";
import {
  apiV1StyleguideRequestSaplingStyleguideWithRequiredRulesInternalSchema,
  apiV1StyleguideRequestSaplingStyleguideWithRequiredRulesSchema,
  type ApiV1StyleguideRequestSaplingStyleguideWithRequiredRules,
} from "../api-v1-styleguide-request-sapling-styleguide-with-required-rules.js";
import {
  apiV1StyleguideRequestSaplingStyleguideInternalSchema,
  apiV1StyleguideRequestSaplingStyleguideSchema,
  type ApiV1StyleguideRequestSaplingStyleguide,
} from "../api-v1-styleguide-request-sapling-styleguide.js";
import {
  apiV1StyleguideRequestInternalSchema,
  apiV1StyleguideRequestSchema,
  type ApiV1StyleguideRequest,
} from "../api-v1-styleguide-request.js";

export type ApiV1StyleguideRequestSaplingStyleguideOneOf =
  | ApiV1StyleguideRequest
  | ApiV1StyleguideRequestSaplingStyleguide
  | ApiV1StyleguideRequestSaplingStyleguideWithRequiredRules
  | ApiV1StyleguideRequestSaplingStyleguideWithOptionalText;

export const apiV1StyleguideRequestSaplingStyleguideOneOfInternalSchema: Schema<ApiV1StyleguideRequestSaplingStyleguideOneOf> =
  s.of<ApiV1StyleguideRequestSaplingStyleguideOneOf>(
    s.union([
      s.lazy(() => apiV1StyleguideRequestInternalSchema),
      s.lazy(() => apiV1StyleguideRequestSaplingStyleguideInternalSchema),
      s.lazy(() => apiV1StyleguideRequestSaplingStyleguideWithRequiredRulesInternalSchema),
      s.lazy(() => apiV1StyleguideRequestSaplingStyleguideWithOptionalTextInternalSchema),
    ]),
  );

export const apiV1StyleguideRequestSaplingStyleguideOneOfSchema: Schema<ApiV1StyleguideRequestSaplingStyleguideOneOf> =
  s.lazySchema(() =>
    s.of<ApiV1StyleguideRequestSaplingStyleguideOneOf>(
      s.union([
        s.lazy(() => apiV1StyleguideRequestSchema),
        s.lazy(() => apiV1StyleguideRequestSaplingStyleguideSchema),
        s.lazy(() => apiV1StyleguideRequestSaplingStyleguideWithRequiredRulesSchema),
        s.lazy(() => apiV1StyleguideRequestSaplingStyleguideWithOptionalTextSchema),
      ]),
    ),
  );
