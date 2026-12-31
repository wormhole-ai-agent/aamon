import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";

import { RuleTester } from "oxlint/plugins-dev";

import plugin from "./plugin.js";

RuleTester.describe = describe;
RuleTester.it = it;

const GUARDED = "async function purge() { await requireAdmin(); }";
const UNGUARDED = "async function purge() { await wipe(); }";
const action = (code, filename = "/repo/app/admin/purge.ts") => ({
  code: `"use server"; ${code}`,
  filename,
});
const hookStatus = (command) =>
  spawnSync(".claude/hooks/pre-bash.sh", {
    input: JSON.stringify({ tool_input: { command } }),
  }).status;
const rejected = (testCase) => ({ ...testCase, errors: 1 });

new RuleTester().run("require-admin", plugin.rules["require-admin"], {
  valid: [
    action(`export ${GUARDED}`),
    action(`export default ${GUARDED}`),
    action(`export default ${GUARDED}`, "/repo/app/admin/purge.tsx"),
    {
      code: "export default function Loading() { return null; }",
      filename: "/repo/app/admin/loading.tsx",
    },
  ],
  invalid: [
    action(`export ${UNGUARDED}`),
    action(`export default ${UNGUARDED}`),
    action('export * from "./wipe";'),
    action(`export ${UNGUARDED}`, "/repo/app/admin/purge.tsx"),
  ].map(rejected),
});

it("wrangler 不論前面接什麼都擋下，只是提到則放行", () => {
  for (const command of [
    "npx wrangler deploy",
    "cd app && CI=1 npx --yes wrangler@4 deploy",
    "timeout 60 npx wrangler deploy",
    "sudo -E env CI=1 wrangler deploy",
    "if true; then npx wrangler deploy; fi",
    'bash -lc "npx wrangler deploy"',
    'bash -c "wrangler"',
  ]) {
    assert.equal(hookStatus(command), 2, command);
  }
  for (const command of [
    "npx cf deploy",
    "grep -rn wrangler lint",
    'git commit -m "drop npx wrangler"',
  ]) {
    assert.equal(hookStatus(command), 0, command);
  }
});

it("已刪除但尚未 stage 的檔案不讓檢查中斷", () => {
  const cwd = mkdtempSync(path.join(tmpdir(), "repo-rules-"));
  try {
    mkdirSync(path.join(cwd, ".claude"));
    for (const [file, content] of Object.entries({
      "skills-lock.json": '{"skills":{}}',
      "package.json": "{}",
      ".claude/settings.json": "{}",
      "gone.sh": "true\n",
      "gone.css": "a{}\n",
    })) {
      writeFileSync(path.join(cwd, file), content);
    }
    execFileSync("git", ["init", "--quiet"], { cwd });
    execFileSync("git", ["add", "."], { cwd });
    rmSync(path.join(cwd, "gone.sh"));
    rmSync(path.join(cwd, "gone.css"));
    const { status, stderr } = spawnSync(
      process.execPath,
      [path.resolve("lint/repo-rules.mjs")],
      { cwd, encoding: "utf8" },
    );
    assert.equal(status, 0, stderr);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
