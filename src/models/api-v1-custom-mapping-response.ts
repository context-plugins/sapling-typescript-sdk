import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customMappingSchema, type CustomMapping } from "./custom-mapping.js";
import { usageVariantQtdtqdSchema, type UsageVariantQtdtqd } from "./usage-variant-qtdtqd.js";

export type ApiV1CustomMappingResponse = {
  customMappings?: CustomMapping[];
  usage?: UsageVariantQtdtqd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1CustomMappingResponseSchema: Schema<ApiV1CustomMappingResponse> =
  s.object<ApiV1CustomMappingResponse>(
    {
      customMappings: s.optional(s.array(s.lazy(() => customMappingSchema))),
      usage: s.optional(s.lazy(() => usageVariantQtdtqdSchema)),
      _keysMap: {
        customMappings: "custom_mappings",
      },
    },
    { additionalProperties: s.json() },
  );
