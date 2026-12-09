import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Type1 = {
  Person: "person",
  Organization: "organization",
  Location: "location",
  Date: "date",
  Time: "time",
  Money: "money",
  Percent: "percent",
  Quantity: "quantity",
  Product: "product",
  Event: "event",
} as const;
export type Type1 = (typeof Type1)[keyof typeof Type1] | (string & {});

export const type1Schema: EnumSchema<Type1> = s.enumOf<Type1>(Type1);
