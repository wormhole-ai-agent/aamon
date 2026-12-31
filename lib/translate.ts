import { z } from "zod";
import type { Locale } from "./i18n/config";
import type { Translation } from "./post-input";

const TRANSLATION_MODEL = "@cf/qwen/qwen3.8-27b";

const MAX_CHUNK_LENGTH = 4000;
const MAX_CONCURRENCY = 4;

export type TextGenerator = (request: {
  system: string;
  user: string;
}) => Promise<string>;

type Block = { text: string; translate: boolean };

const FENCE_OPEN = /^(`{3,}(?=[^`]*$)|~{3,})/;

function closesFence(line: string, opener: string): boolean {
  const marker = line.trim();
  return (
    marker.length >= opener.length &&
    marker === (opener[0] ?? "").repeat(marker.length)
  );
}

const LANGUAGE_NAMES: Record<Locale, string> = {
  "zh-TW": "Traditional Chinese (Taiwan)",
  zh: "Simplified Chinese",
  en: "English",
};

const completionSchema = z.union([
  z.object({
    choices: z
      .array(
        z.object({
          message: z.object({ content: z.string() }),
          finish_reason: z.string().nullish(),
        }),
      )
      .min(1),
  }),
  z.object({ response: z.string() }),
]);

export function splitMarkdown(markdown: string): Array<Block> {
  const blocks: Array<Block> = [];
  let paragraph: Array<string> = [];
  let fence: Array<string> | null = null;
  let opener = "";
  const flush = () => {
    if (paragraph.length > 0) {
      blocks.push({ text: paragraph.join("\n"), translate: true });
      paragraph = [];
    }
  };
  for (const line of markdown.split("\n")) {
    if (fence) {
      fence.push(line);
      if (closesFence(line, opener)) {
        blocks.push({ text: fence.join("\n"), translate: false });
        fence = null;
      }
    } else if (FENCE_OPEN.test(line.trim())) {
      flush();
      opener = FENCE_OPEN.exec(line.trim())?.[1] ?? "";
      fence = [line];
    } else if (line.trim() === "") {
      flush();
    } else {
      paragraph.push(line);
    }
  }
  flush();
  if (fence) {
    blocks.push({ text: fence.join("\n"), translate: false });
  }
  return blocks;
}

function splitOversize(block: Block, maxLength: number): Array<Block> {
  if (!block.translate || block.text.length <= maxLength) {
    return [block];
  }
  const parts: Array<string> = [];
  let current = "";
  for (const line of block.text.split("\n")) {
    if (current !== "" && current.length + line.length + 1 > maxLength) {
      parts.push(current);
      current = line;
    } else {
      current = current === "" ? line : `${current}\n${line}`;
    }
  }
  parts.push(current);
  return parts.map((text) => ({ text, translate: true }));
}

async function mapLimit<T, R>(
  items: ReadonlyArray<T>,
  limit: number,
  run: (item: T) => Promise<R>,
): Promise<Array<R>> {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await run(items[index]);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker),
  );
  return results;
}

export function chunkBlocks(
  blocks: Array<Block>,
  maxLength = MAX_CHUNK_LENGTH,
): Array<Block> {
  const chunks: Array<Block> = [];
  for (const block of blocks.flatMap((item) =>
    splitOversize(item, maxLength),
  )) {
    const last = chunks.at(-1);
    if (
      last?.translate &&
      block.translate &&
      last.text.length + block.text.length + 2 <= maxLength
    ) {
      last.text = `${last.text}\n\n${block.text}`;
    } else {
      chunks.push({ ...block });
    }
  }
  return chunks;
}

function systemPrompt(from: Locale, to: Locale, kind: "markdown" | "text") {
  return [
    `You are a professional translator. Translate the user's ${kind === "markdown" ? "Markdown" : "text"} from ${LANGUAGE_NAMES[from]} to ${LANGUAGE_NAMES[to]}.`,
    "Keep Markdown syntax, link targets, image URLs, inline code and HTML exactly as they are.",
    "Reply with the translation only, without explanations or surrounding quotes.",
  ].join(" ");
}

export function parseCompletion(output: unknown): string {
  const parsed = completionSchema.parse(output);
  if ("choices" in parsed && parsed.choices[0]?.finish_reason === "length") {
    throw new Error("Truncated translation output");
  }
  const text =
    "response" in parsed
      ? parsed.response
      : (parsed.choices[0]?.message.content ?? "");
  return text.replaceAll(/<think>[\s\S]*?<\/think>/g, "").trim();
}

export function workersAiGenerator(ai: Ai): TextGenerator {
  return async ({ system, user }) =>
    parseCompletion(
      await ai.run(TRANSLATION_MODEL, {
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        chat_template_kwargs: { enable_thinking: false },
      }),
    );
}

export async function translatePost(
  source: Translation,
  from: Locale,
  to: Locale,
  generate: TextGenerator,
): Promise<Translation> {
  const translateText = async (text: string, kind: "markdown" | "text") => {
    if (text.trim() === "") {
      return text;
    }
    const output = await generate({
      system: systemPrompt(from, to, kind),
      user: text,
    });
    if (output.trim() === "") {
      throw new Error("Empty translation output");
    }
    return output;
  };
  const chunks = chunkBlocks(splitMarkdown(source.content));
  const jobs: Array<() => Promise<string>> = [
    () => translateText(source.title, "text"),
    () => translateText(source.excerpt, "text"),
    ...chunks.map(
      (chunk) => () =>
        chunk.translate
          ? translateText(chunk.text, "markdown")
          : Promise.resolve(chunk.text),
    ),
  ];
  const [title, excerpt, ...contentChunks] = await mapLimit(
    jobs,
    MAX_CONCURRENCY,
    (job) => job(),
  );
  return {
    title: title ?? "",
    excerpt: excerpt ?? "",
    content: contentChunks.join("\n\n"),
  };
}
