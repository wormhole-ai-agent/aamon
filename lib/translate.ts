import { z } from "zod";
import type { Locale } from "./i18n/config";
import type { Translation } from "./post-input";

export const TRANSLATION_MODEL = "@cf/qwen/qwen3.8-27b";

export const MAX_CHUNK_LENGTH = 4000;

export type TextGenerator = (request: {
  system: string;
  user: string;
}) => Promise<string>;

type Block = { text: string; translate: boolean };

const FENCE = /^(```|~~~)/;

const LANGUAGE_NAMES: Record<Locale, string> = {
  "zh-TW": "Traditional Chinese (Taiwan)",
  zh: "Simplified Chinese",
  en: "English",
};

const completionSchema = z.union([
  z.object({
    choices: z
      .array(z.object({ message: z.object({ content: z.string() }) }))
      .min(1),
  }),
  z.object({ response: z.string() }),
]);

export function splitMarkdown(markdown: string): Array<Block> {
  const blocks: Array<Block> = [];
  let paragraph: Array<string> = [];
  let fence: Array<string> | null = null;
  const flush = () => {
    if (paragraph.length > 0) {
      blocks.push({ text: paragraph.join("\n"), translate: true });
      paragraph = [];
    }
  };
  for (const line of markdown.split("\n")) {
    if (fence) {
      fence.push(line);
      if (FENCE.test(line.trim())) {
        blocks.push({ text: fence.join("\n"), translate: false });
        fence = null;
      }
    } else if (FENCE.test(line.trim())) {
      flush();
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

export function chunkBlocks(
  blocks: Array<Block>,
  maxLength = MAX_CHUNK_LENGTH,
): Array<Block> {
  const chunks: Array<Block> = [];
  for (const block of blocks) {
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
  const [title, excerpt, ...contentChunks] = await Promise.all([
    translateText(source.title, "text"),
    translateText(source.excerpt, "text"),
    ...chunks.map((chunk) =>
      chunk.translate
        ? translateText(chunk.text, "markdown")
        : Promise.resolve(chunk.text),
    ),
  ]);
  return {
    title: title ?? "",
    excerpt: excerpt ?? "",
    content: contentChunks.join("\n\n"),
  };
}
