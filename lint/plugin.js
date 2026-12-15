const TOOLING =
  /^\s*(oxlint-|eslint-|@ts-|\/\s*<reference|@vitest-environment)/;

export default {
  meta: { name: "aamon" },
  rules: {
    "no-comments": {
      create(context) {
        return {
          Program() {
            for (const comment of context.sourceCode.getAllComments()) {
              if (TOOLING.test(comment.value)) {
                continue;
              }
              context.report({
                loc: comment.loc,
                message: "禁止註解：以命名與型別表達意圖。",
              });
            }
          },
        };
      },
    },
    "no-img": {
      create(context) {
        return {
          JSXOpeningElement(node) {
            if (
              node.name.type === "JSXIdentifier" &&
              node.name.name === "img"
            ) {
              context.report({
                node,
                message: "禁用 <img>：改用 next/image。",
              });
            }
          },
        };
      },
    },
  },
};
