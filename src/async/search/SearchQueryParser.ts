import { parse } from "liqe";
import { ErrorMessageTranslator } from "../../i18n/ErrorMessageTranslator.ts";
import type { ErrorDetail, ErrorResponse } from "../../types/Response.ts";
import { ParsedSearchTermAccessor } from "./types.ts";
import type { ParsedSearchTerm } from "./types.ts";

type SearchQueryErrorCode = Extract<
  ErrorResponse["error"]["code"],
  `SEARCH_QUERY_${string}`
>;

function preprocessQuery(query: string): string {
  const commaExpanded = preprocessCommaOr(query);
  return quoteRelativeDateValues(commaExpanded);
}

function quoteRelativeDateValues(query: string): string {
  return query.replace(
    /\b(after|before|date):([+-]?\d+[dwmy])\b/gi,
    (_, field, value) => `${field}:"${value}"`,
  );
}

function escapeForDoubleQuotedValue(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function isRegexFieldValue(value: string): boolean {
  return /^\/.*\/[dgimsuy]*$/.test(value);
}

function tokenizeSearchQuery(query: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  while (i < query.length) {
    while (i < query.length && /[\s\t]/.test(query[i])) i++;
    if (i >= query.length) break;
    let token = "";
    if (query[i] === '"' || query[i] === "'") {
      const q = query[i];
      token += query[i++];
      while (i < query.length && query[i] !== q) {
        token += query[i];
        if (query[i] === "\\") i++;
        i++;
      }
      if (i < query.length) token += query[i++];
      tokens.push(token);
      continue;
    }
    while (i < query.length && !/[\s\t]/.test(query[i])) {
      if (query[i] === '"' || query[i] === "'") {
        const q = query[i];
        token += query[i++];
        while (i < query.length && query[i] !== q) {
          token += query[i];
          if (query[i] === "\\") i++;
          i++;
        }
        if (i < query.length) token += query[i++];
        continue;
      }
      token += query[i++];
    }
    if (token) tokens.push(token);
  }
  return tokens;
}

function findUnquotedSlashFieldToken(
  query: string,
): { field: string; value: string } | undefined {
  for (const token of tokenizeSearchQuery(query)) {
    const colonIdx = token.indexOf(":");
    if (colonIdx <= 0) continue;
    const field = token.slice(0, colonIdx);
    const value = token.slice(colonIdx + 1);
    if (value === "") continue;
    if (value.startsWith('"') || value.startsWith("'")) continue;
    if (!value.includes("/")) continue;
    if (isRegexFieldValue(value)) continue;
    return { field, value };
  }
  return undefined;
}

function formatDetailsForTranslator(
  details?: ErrorDetail,
): Record<string, string | number> | undefined {
  if (details == null) {
    return undefined;
  }
  const out: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(details)) {
    if (typeof value === "string" || typeof value === "number") {
      out[key] = value;
    }
  }
  return out;
}

function throwSearchQueryParseError(
  code: SearchQueryErrorCode,
  details?: ErrorDetail,
): never {
  const formatDetails = formatDetailsForTranslator(details);
  const response: ErrorResponse = {
    status: "error",
    error: {
      code,
      message: ErrorMessageTranslator.format(code, formatDetails),
      ...(details !== undefined ? { details } : {}),
    },
  };
  throw response;
}

function buildAndThrowSearchQueryParseError(
  query: string,
  cause?: unknown,
): never {
  const slashField = findUnquotedSlashFieldToken(query);
  if (slashField) {
    throwSearchQueryParseError("SEARCH_QUERY_FIELD_VALUE_QUOTE_SLASH", {
      field: slashField.field,
      escapedValue: escapeForDoubleQuotedValue(slashField.value),
    });
  }

  if (
    cause != null &&
    typeof cause === "object" &&
    "line" in cause &&
    "column" in cause &&
    typeof (cause as { message?: unknown }).message === "string"
  ) {
    const syntax = cause as {
      message: string;
      line: number;
      column: number;
    };
    throwSearchQueryParseError("SEARCH_QUERY_SYNTAX", {
      line: syntax.line,
      column: syntax.column,
      parserMessage: syntax.message,
    });
  }

  if (cause instanceof Error && cause.message === "Ambiguous results.") {
    throwSearchQueryParseError("SEARCH_QUERY_AMBIGUOUS");
  }

  if (cause instanceof Error && cause.message === "Found no parsings.") {
    throwSearchQueryParseError("SEARCH_QUERY_UNPARSEABLE");
  }

  throwSearchQueryParseError("SEARCH_QUERY_INVALID");
}

/**
 * Expands field:val1,val2 to field:val1 OR field:val2 so liqe can parse it.
 * Only expands commas within the value part after a colon to avoid breaking quoted commas.
 */
function preprocessCommaOr(query: string): string {
  const tokens = tokenizeSearchQuery(query);

  const expanded = tokens.map((t) => {
    const colonIdx = t.indexOf(":");
    if (colonIdx === -1) return t;
    const field = t.slice(0, colonIdx + 1);
    const valuePart = t.slice(colonIdx + 1);
    const segments: string[] = [];
    let segStart = 0;
    for (let j = 0; j <= valuePart.length; j++) {
      if (j === valuePart.length || valuePart[j] === ",") {
        segments.push(valuePart.slice(segStart, j).trim());
        segStart = j + 1;
      }
    }
    if (segments.length <= 1) return t;
    return segments
      .map((s) => {
        const needsQuotes = s.includes(":") || s.includes(" ");
        const escaped = needsQuotes ? `"${s.replace(/"/g, '\\"')}"` : s;
        return field + escaped;
      })
      .join(" OR ");
  });

  return expanded.join(" ");
}

export class SearchQueryParser {
  public parse(query: string): ParsedSearchTerm[] {
    const preprocessed = preprocessQuery(query.trim());
    try {
      const ast = parse(preprocessed);
      return ParsedSearchTermAccessor.fromLiqe(ast);
    } catch (err) {
      buildAndThrowSearchQueryParseError(query.trim(), err);
    }
  }
}
