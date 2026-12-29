import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

const bannedMatchers = ["toBeDefined", "toBeTruthy", "toBeFalsy"].flatMap(
  (matcher) =>
    ["", "not.", "resolves.", "rejects.", "resolves.not.", "rejects.not."].map(
      (prefix) => `${prefix}${matcher}`,
    ),
);

export default defineConfig({
  extends: [cloudflare],
  plugins: [
    "eslint",
    "typescript",
    "unicorn",
    "oxc",
    "react",
    "vitest",
    "node",
  ],
  env: cloudflare.env,
  ignorePatterns: [
    ...cloudflare.ignorePatterns,
    ".cloudflare/**",
    ".vinext/**",
    "dist/**",
    "migrations/**",
    ".claude/**",
    "components/ui/**",
  ],
  jsPlugins: ["@shadcn/lint", "./lint/plugin.js"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        paths: [
          {
            name: "react",
            importNames: ["useEffect"],
            message:
              "禁用 useEffect：改用 render 時計算、事件處理或 server 端資料取得。",
          },
        ],
        patterns: [
          {
            group: ["radix-ui", "radix-ui/**", "@radix-ui/**", "@base-ui/**"],
            message: "UI 一律經由 @/components/ui（shadcn base）。",
          },
        ],
      },
    ],
    "aamon/no-comments": "error",
    "node/no-process-env": "error",
    "aamon/no-img": "error",
    "aamon/no-native-controls": "error",
    "aamon/no-dangerous-html": "error",
    "aamon/no-control-roles": "error",
    "aamon/require-admin": "error",
    "aamon/no-storage-class": "error",
    "shadcn/no-restyle": "error",
    "shadcn/no-raw-colors": "error",
    "shadcn/no-arbitrary-values": "error",
    "shadcn/no-inline-styles": "error",
    "shadcn/no-unknown-classes": "error",
    "shadcn/require-static-classes": "error",
    "vitest/consistent-test-it": [
      "error",
      { fn: "test", withinDescribe: "test" },
    ],
    "vitest/prefer-import-in-mock": "error",
    "vitest/no-restricted-matchers": [
      "error",
      Object.fromEntries(
        bannedMatchers.map((key) => [
          key,
          "改用更精確的斷言（toBe / toEqual / toBeNull 等）",
        ]),
      ),
    ],
    "vitest/no-hooks": "error",
    "vitest/valid-title": "error",
  },
  overrides: [
    {
      files: ["test/**"],
      rules: { "aamon/no-fake-tables": "error" },
    },
    {
      files: ["**/*.tsx"],
      rules: {
        "@typescript-eslint/no-misused-promises": [
          "error",
          { checksVoidReturn: { attributes: false } },
        ],
      },
    },
    {
      files: ["components/json-ld.tsx"],
      rules: { "aamon/no-dangerous-html": "off" },
    },
    {
      files: ["lib/og-image.tsx"],
      rules: {
        "shadcn/no-inline-styles": "off",
        "shadcn/no-raw-colors": "off",
      },
    },
  ],
});
