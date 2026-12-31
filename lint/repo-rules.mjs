import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

import postcss from "postcss";

const VENDORED_SKILLS = Object.keys(
  JSON.parse(readFileSync("skills-lock.json", "utf8")).skills,
).map((name) => `:!.claude/skills/${name}`);

const WRANGLER_GUARD = ".claude/hooks/pre-bash.sh";
const SHELL_COMMENT = /^\s*#(?!!)|\s#\s/;
const SCRIPT_COMMENT = /^\s*(\/\/|\/\*)/;
const WRANGLER = /(^|[\s"'/;&|(])wrangler(?=[\s"'@;&|)]|$)/;
const VITEST = /(^|[\s"'/;&|(])vitest(?=[\s"';&|)]|$)/;
const VITEST_ONCE = /\bvitest(\s+\S+)*?\s+(run|--run)\b/;
const WATCH = /\s(--watch|-w)\b(?!=false)/;

const list = (...patterns) =>
  execFileSync(
    "git",
    [
      "ls-files",
      "-z",
      "--cached",
      "--others",
      "--exclude-standard",
      "--",
      ...patterns,
      ...VENDORED_SKILLS,
    ],
    { encoding: "utf8" },
  )
    .split("\0")
    .filter((file) => file && existsSync(file));

function report(file, line, message) {
  process.stderr.write(`${file}:${line} ${message}\n`);
  process.exitCode = 1;
}

function checkLines(files, violates, message) {
  for (const file of files) {
    for (const [index, line] of readFileSync(file, "utf8")
      .split("\n")
      .entries()) {
      if (violates(line)) {
        report(file, index + 1, message);
      }
    }
  }
}

for (const file of list("*.css")) {
  postcss
    .parse(readFileSync(file, "utf8"), { from: file })
    .walkComments((comment) =>
      report(file, comment.source.start.line, "禁止 CSS 註解。"),
    );
}

const scripts = list("*.sh", "*.yml", "*.yaml");
const commands = [...scripts, "package.json", ".claude/settings.json"];

checkLines(scripts, (line) => SHELL_COMMENT.test(line), "禁止註解。");
checkLines(
  list(".claude/*.mjs"),
  (line) => SCRIPT_COMMENT.test(line),
  "禁止註解。",
);
checkLines(
  commands.filter((file) => file !== WRANGLER_GUARD),
  (line) => WRANGLER.test(line),
  "Cloudflare 一律使用 cf，不使用 wrangler。",
);
checkLines(
  commands,
  (line) =>
    VITEST.test(line) &&
    !/"vitest":/.test(line) &&
    (!VITEST_ONCE.test(line) || WATCH.test(line)),
  "hook 與 CI 的 vitest 必須單次執行，不可用 watch 模式。",
);
