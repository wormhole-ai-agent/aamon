import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

import postcss from "postcss";

const files = execFileSync(
  "git",
  [
    "ls-files",
    "-z",
    "--cached",
    "--others",
    "--exclude-standard",
    "--",
    "*.css",
    ":!.claude",
  ],
  { encoding: "utf8" },
)
  .split("\0")
  .filter(Boolean);

for (const file of files) {
  postcss
    .parse(readFileSync(file, "utf8"), { from: file })
    .walkComments((comment) => {
      process.stderr.write(
        `${file}:${comment.source.start.line} 禁止 CSS 註解。\n`,
      );
      process.exitCode = 1;
    });
}
