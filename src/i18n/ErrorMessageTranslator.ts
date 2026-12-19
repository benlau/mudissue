import { intl } from "../intl.ts";
import type { ErrorCode } from "../types/errors.ts";
import type { ErrorResponse } from "../types/Response.ts";
import {
  errorMessageCatalog,
  type ErrorMessageCatalogCode,
} from "./errorMessages.ts";

export class ErrorMessageTranslator {
  static format(
    code: ErrorCode,
    details?: Record<string, string | number>,
  ): string {
    const descriptor = errorMessageCatalog[code as ErrorMessageCatalogCode];
    return intl.formatMessage(descriptor, details ?? {});
  }

  static formatError(error: ErrorResponse["error"]): string {
    const details: Record<string, string | number> = {};
    if (error.details != null) {
      for (const [key, value] of Object.entries(error.details)) {
        if (typeof value === "string" || typeof value === "number") {
          details[key] = value;
        }
      }
    }
    return this.format(error.code as ErrorCode, details);
  }
}
