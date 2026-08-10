import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { topicPrompt, translatePrompt, type TopicContent } from "@/ai/prompts";

const topicSchema = z.object({
  topicTitle: z.string(),
  introduction: z.string(),
  deepExplanation: z.string(),
  example: z.string(),
  recognition: z.string(),
  defensiveInsight: z.string(),
  reflection: z.string(),
  evidenceLevel: z.string(),
});

const generateInput = z.object({
  bookTitle: z.string(),
  chapterTitle: z.string(),
  chapterSubtitle: z.string(),
  topic: z.string(),
});

const topicJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    topicTitle: { type: "string" },
    introduction: { type: "string" },
    deepExplanation: { type: "string" },
    example: { type: "string" },
    recognition: { type: "string" },
    defensiveInsight: { type: "string" },
    reflection: { type: "string" },
    evidenceLevel: { type: "string", enum: ["Strong evidence", "Moderate evidence", "Debated", "Historical concept"] },
  },
  required: [
    "topicTitle", "introduction", "deepExplanation", "example",
    "recognition", "defensiveInsight", "reflection", "evidenceLevel"
  ],
} as const;

async function runCodex(prompt: string): Promise<TopicContent> {
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) {
    throw new Error("Missing GROQ_API_KEY. Add it to .env.local and restart the dev server.");
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: "You are the Codex of Fallen. Return only the requested structured manuscript data. Follow the JSON schema exactly. Do not add extra fields.",
        },
        { role: "user", content: prompt },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "codex_topic",
          strict: true,
          schema: topicJsonSchema,
        },
      },
      reasoning_effort: "low",
    }),
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    console.error("Groq API error:", response.status, body);
    const message = body?.error?.message || `Groq API returned HTTP ${response.status}.`;
    throw new Error(message);
  }

  const text = body?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) {
    console.error("Unexpected Groq response:", body);
    throw new Error("Groq returned an empty response.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    console.error("Groq returned non-JSON content:", text);
    throw new Error("Groq returned invalid JSON.");
  }

  const result = topicSchema.safeParse(parsed);
  if (!result.success) {
    console.error("Groq schema validation failed:", result.error.flatten(), parsed);
    throw new Error("Groq returned data that does not match the Codex schema.");
  }

  return result.data;
}

export const generateTopicPage = createServerFn({ method: "POST" })
  .validator((input: unknown) => generateInput.parse(input))
  .handler(async ({ data }) => runCodex(topicPrompt(data)));

export const translateTopicPage = createServerFn({ method: "POST" })
  .validator((input: unknown) => topicSchema.parse(input))
  .handler(async ({ data }) => runCodex(translatePrompt(data)));
