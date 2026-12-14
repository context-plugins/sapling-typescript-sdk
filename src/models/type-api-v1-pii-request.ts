import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeApiV1PiiRequest = {
  Email: "email",
  Phone: "phone",
  Ssn: "ssn",
  CreditCard: "credit_card",
  IpAddress: "ip_address",
  Iban: "iban",
  UsBankRouting: "us_bank_routing",
  Person: "person",
  Organization: "organization",
  Location: "location",
} as const;
export type TypeApiV1PiiRequest =
  | (typeof TypeApiV1PiiRequest)[keyof typeof TypeApiV1PiiRequest]
  | (string & {});

export const typeApiV1PiiRequestSchema: EnumSchema<TypeApiV1PiiRequest> =
  s.enumOf<TypeApiV1PiiRequest>(TypeApiV1PiiRequest);
