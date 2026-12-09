import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Label2 = {
  _0: 0,
  _1: 1,
} as const;
export type Label2 = (typeof Label2)[keyof typeof Label2] | (number & {});

export const label2Schema: EnumSchema<Label2> = s.enumOf<Label2>(Label2);
