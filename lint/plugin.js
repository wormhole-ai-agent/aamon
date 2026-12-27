const TOOLING =
  /^\s*(oxlint-|eslint-|@ts-|\/\s*<reference|@vitest-environment)/;

const NATIVE_CONTROLS = new Set([
  "button",
  "dialog",
  "hr",
  "input",
  "label",
  "select",
  "table",
  "textarea",
]);

const isHiddenInput = (node) =>
  node.name.name === "input" &&
  node.attributes.some(
    (attribute) =>
      attribute.type === "JSXAttribute" &&
      attribute.name.name === "type" &&
      attribute.value?.value === "hidden",
  );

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
    "no-dangerous-html": {
      create(context) {
        return {
          JSXAttribute(node) {
            if (
              node.name.type === "JSXIdentifier" &&
              node.name.name === "dangerouslySetInnerHTML"
            ) {
              context.report({
                node,
                message: "禁用 dangerouslySetInnerHTML：改以 React 元素輸出。",
              });
            }
          },
        };
      },
    },
    "no-native-controls": {
      create(context) {
        return {
          JSXOpeningElement(node) {
            if (
              node.name.type === "JSXIdentifier" &&
              NATIVE_CONTROLS.has(node.name.name) &&
              !isHiddenInput(node)
            ) {
              context.report({
                node,
                message: `禁用原生 <${node.name.name}>：改用 @/components/ui（shadcn base）。`,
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
