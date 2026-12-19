import { SearchQueryParser } from "../../../src/async/search/SearchQueryParser.ts";
import { ErrorResponseAccessor } from "../../../src/types/Response.ts";

describe("SearchQueryParser", () => {
  test("parses text, phrase, and negation terms", () => {
    const parser = new SearchQueryParser();
    const terms = parser.parse('hello "promo code" -spam');

    expect(terms).toEqual([
      { type: "text", value: "hello", negated: false },
      { type: "phrase", value: "promo code", negated: false },
      { type: "text", value: "spam", negated: true },
    ]);
  });

  test("parses tag: as tag type", () => {
    const parser = new SearchQueryParser();
    const tagTerms = parser.parse("tag:bug");

    expect(tagTerms).toEqual([
      { type: "tag", value: "bug", negated: false },
    ]);
  });

  test("parses operator terms with parsed dates", () => {
    const parser = new SearchQueryParser();
    const terms = parser.parse("tag:important after:-7d");

    const tagTerm = terms.find((term) => term.type === "tag");
    const afterTerm = terms.find((term) => term.type === "after");

    expect(tagTerm).toEqual(
      expect.objectContaining({
        type: "tag",
        value: "important",
        negated: false,
      }),
    );
    expect(afterTerm).toEqual(
      expect.objectContaining({
        type: "after",
        value: "-7d",
        negated: false,
      }),
    );
    expect(afterTerm?.date).toBeInstanceOf(Date);
  });

  test("parses OR lists for a single operator", () => {
    const parser = new SearchQueryParser();
    const terms = parser.parse("tag:important,open");

    expect(terms).toEqual(
      [
        {
          type: "or",
          value: "OR",
          negated: false,
          terms: [
            {
              type: "tag",
              value: "important",
              negated: false,
            },
            {
              type: "tag",
              value: "open",
              negated: false,
            }
          ]
        }
      ]
    );
  });

  test("throws a field-specific error for unquoted path-like field values", () => {
    const parser = new SearchQueryParser();
    const path =
      "/home/ubuntu/src/oursky/worktree-formx-clark/PR678-branded-public-intake-form";

    let thrown: unknown;
    try {
      parser.parse(`worktree_path:${path}`);
    } catch (err) {
      thrown = err;
    }
    expect(ErrorResponseAccessor.is(thrown)).toBe(true);
    if (!ErrorResponseAccessor.is(thrown)) {
      return;
    }
    expect(thrown.error.code).toBe("SEARCH_QUERY_FIELD_VALUE_QUOTE_SLASH");
    expect(thrown.error.details).toEqual({
      field: "worktree_path",
      escapedValue: path,
    });
    expect(thrown.error.message).toMatch(/worktree_path/);
  });

  test("parses quoted absolute paths on field filters", () => {
    const parser = new SearchQueryParser();
    const path = "/home/ubuntu/src/foo/bar";

    expect(parser.parse(`worktree_path:"${path}"`)).toEqual([
      { type: "worktree_path", value: path, negated: false },
    ]);
  });

  test("parses OR lists with repeated operator tokens", () => {
    const parser = new SearchQueryParser();
    const terms = parser.parse("tag:important,tag:open");

    expect(terms).toEqual(
      [
        {
          type: "or",
          value: "OR",
          negated: false,
          terms: [
            {
              type: "tag",
              value: "important",
              negated: false,
            },
            {
              type: "tag",
              value: "tag:open",
              negated: false,
            }
          ]
        }
      ]
    );
  });
});
