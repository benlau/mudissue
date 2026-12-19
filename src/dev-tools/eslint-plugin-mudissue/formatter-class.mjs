import path from "node:path";

const MODULE_LAYERS_DOC = "docs/dev/module-layers.md";
const FORMATTER_DIR = "src/foundation/formatter/";

function isFormatterDirectoryFile(filename, cwd) {
  const relative = path.relative(cwd, filename).split(path.sep).join("/");
  if (relative.startsWith("..") || !relative.startsWith(FORMATTER_DIR)) {
    return false;
  }
  return relative.endsWith(".ts") && !relative.endsWith(".d.ts");
}

function expectedFormatterClassName(relativePath) {
  const basename = path.basename(relativePath, ".ts");
  return basename.endsWith("Formatter") ? basename : null;
}

export const formatterClassRule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Require an exported *Formatter class in src/foundation/formatter/ (basename must match class name)",
    },
    schema: [],
    messages: {
      missingClass:
        "Export a class named `{expected}` from this file. See ${MODULE_LAYERS_DOC}.",
      wrongName:
        "Exported formatter class must be named `{expected}` (match the filename).",
      notFormatterSuffix: "Formatter class name must end with `Formatter`.",
    },
  },
  create(context) {
    const cwd = context.cwd ?? process.cwd();
    if (!isFormatterDirectoryFile(context.filename, cwd)) {
      return {};
    }

    const relativePath = path
      .relative(cwd, context.filename)
      .split(path.sep)
      .join("/");
    const expected = expectedFormatterClassName(relativePath);
    if (expected == null) {
      return {};
    }

    let exportedFormatterClassName = null;

    return {
      ExportNamedDeclaration(node) {
        const declaration = node.declaration;
        if (declaration?.type !== "ClassDeclaration" || declaration.id == null) {
          return;
        }
        const className = declaration.id.name;
        if (!className.endsWith("Formatter")) {
          context.report({
            node: declaration.id,
            messageId: "notFormatterSuffix",
          });
          return;
        }
        if (className !== expected) {
          context.report({
            node: declaration.id,
            messageId: "wrongName",
            data: { expected },
          });
          return;
        }
        exportedFormatterClassName = className;
      },
      "Program:exit"(node) {
        if (exportedFormatterClassName == null) {
          context.report({
            node,
            messageId: "missingClass",
            data: { expected },
          });
        }
      },
    };
  },
};