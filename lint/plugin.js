const TOOLING =
  /^\s*(oxlint-|eslint-|@ts-|\/\s*<reference|@vitest-environment)/;

const NATIVE_CONTROLS = new Set([
  "button",
  "details",
  "dialog",
  "hr",
  "input",
  "label",
  "meter",
  "progress",
  "select",
  "table",
  "textarea",
]);

const CONTROL_ROLES = new Set([
  "alertdialog",
  "button",
  "checkbox",
  "combobox",
  "dialog",
  "listbox",
  "menu",
  "menuitem",
  "menuitemcheckbox",
  "menuitemradio",
  "option",
  "progressbar",
  "radio",
  "slider",
  "spinbutton",
  "switch",
  "tab",
  "tablist",
  "tabpanel",
  "textbox",
  "tooltip",
]);

const ADMIN_ACTIONS = /\/app\/admin\/.*\.ts$/;
const ADMIN_COMPONENTS = /\/app\/admin\/.*\.tsx$/;
const ADMIN_PAGES = /\/app\/admin\/(.*\/)?(page|layout)\.tsx$/;
const ADMIN_ROUTES = /\/app\/admin\/(.*\/)?route\.ts$/;

const isRequireAdmin = (statement) =>
  statement?.type === "ExpressionStatement" &&
  statement.expression.type === "AwaitExpression" &&
  statement.expression.argument.type === "CallExpression" &&
  statement.expression.argument.callee.name === "requireAdmin";

const exportedFunction = (node) => {
  const { declaration } = node;
  return declaration?.type === "FunctionDeclaration" && declaration.async
    ? declaration
    : null;
};

const isServerActionFile = ({ body }) =>
  body.some((statement) => statement.directive === "use server");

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
    "no-control-roles": {
      create(context) {
        return {
          JSXAttribute(node) {
            const element = node.parent.name;
            if (
              node.name.name === "role" &&
              element.type === "JSXIdentifier" &&
              /^[a-z]/.test(element.name) &&
              CONTROL_ROLES.has(node.value?.value)
            ) {
              context.report({
                node,
                message: `禁止以 role="${node.value.value}" 手刻元件：改用 @/components/ui（shadcn base）。`,
              });
            }
          },
        };
      },
    },
    "require-admin": {
      create(context) {
        const { filename } = context;
        const message = "後台入口第一行必須是 await requireAdmin()。";
        if (ADMIN_ROUTES.test(filename)) {
          return {
            Program(node) {
              const verified = node.body.some(
                (statement) =>
                  statement.type === "ImportDeclaration" &&
                  statement.specifiers.some(
                    ({ local }) => local.name === "isAdminAuthorized",
                  ),
              );
              if (!verified) {
                context.report({
                  node,
                  message: "後台 route handler 必須使用 isAdminAuthorized。",
                });
              }
            },
          };
        }
        if (ADMIN_PAGES.test(filename)) {
          return {
            ExportDefaultDeclaration(node) {
              if (!isRequireAdmin(exportedFunction(node)?.body.body[0])) {
                context.report({ node, message });
              }
            },
          };
        }
        if (
          ADMIN_ACTIONS.test(filename) ||
          (ADMIN_COMPONENTS.test(filename) &&
            isServerActionFile(context.sourceCode.ast))
        ) {
          const check = (node) => {
            if (
              node.exportKind !== "type" &&
              !isRequireAdmin(exportedFunction(node)?.body.body[0])
            ) {
              context.report({ node, message });
            }
          };
          return {
            ExportNamedDeclaration: check,
            ExportDefaultDeclaration: check,
            ExportAllDeclaration: check,
          };
        }
        return {};
      },
    },
    "no-storage-class": {
      create(context) {
        return {
          Property(node) {
            if (
              node.key.name === "storageClass" ||
              node.key.value === "storageClass"
            ) {
              context.report({
                node,
                message: "R2 只使用 Standard storage class。",
              });
            }
          },
        };
      },
    },
    "no-fake-tables": {
      create(context) {
        const check = (node, text) => {
          if (/create\s+table/i.test(text)) {
            context.report({
              node,
              message: "測試一律套用真正的 migrations，不手寫資料表。",
            });
          }
        };
        return {
          Literal(node) {
            if (typeof node.value === "string") {
              check(node, node.value);
            }
          },
          TemplateElement(node) {
            check(node, node.value.raw);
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
