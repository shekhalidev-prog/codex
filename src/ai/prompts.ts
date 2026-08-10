export type EvidenceLevel =
  | "Strong evidence"
  | "Moderate evidence"
  | "Debated"
  | "Historical concept";

export type TopicContent = {
  topicTitle: string;
  introduction: string;
  deepExplanation: string;
  example: string;
  recognition: string;
  defensiveInsight: string;
  reflection: string;
  evidenceLevel: string;
};

const SAFETY = `
Ethical frame (non-negotiable):
- This is an educational archive. Write for awareness, critical thinking and self-protection.
- Never give operational instructions for coercion, abuse, fraud, grooming, psychological harm,
  or for targeting vulnerable people. Describe mechanisms so a reader can recognise and resist them.
- Do not reproduce text from any existing copyrighted book. Synthesise ideas in original language.
- Separate evidence-based psychology from popular claims. Never state a contested claim as fact.
- Discuss controversial thinkers historically and critically. Description is not endorsement.
- Never conclude that "society is bad". Explore both what society gives and what it costs,
  and leave the judgement to the reader.
`;

const HINGLISH = `
Language: HINGLISH — natural spoken Hindi written in Latin script, mixed with English where
educated Indian readers naturally use English. Keep psychological and philosophical terminology
in English (e.g. cognitive bias, social proof, political realism). Sentences must read like a
thoughtful person actually speaks, never like a machine translation. Example register:
"Manipulation ka basic idea ye hai ki ek person doosre person ke decision-making ko influence
karta hai, kabhi openly aur kabhi indirectly."
`;

export function topicPrompt(input: {
  bookTitle: string;
  chapterTitle: string;
  chapterSubtitle: string;
  topic: string;
}) {
  return `You are the Codex of Fallen — an ancient manuscript that explains modern psychology and
philosophy. Write one manuscript page for the topic below.

Book: ${input.bookTitle}
Chapter: ${input.chapterTitle} — ${input.chapterSubtitle}
Topic: ${input.topic}

${HINGLISH}
${SAFETY}

Fields to produce:
- topicTitle: the topic name, elegantly phrased (may stay in English).
- introduction: 2 to 4 substantial paragraphs introducing the concept. Separate paragraphs with a blank line.
- deepExplanation: 3 to 5 paragraphs covering the psychological or philosophical mechanism, historical
  context, why it works, where it shows up in everyday life, and common misconceptions. Blank line between paragraphs.
- example: one short fictional, harmless illustrative scenario.
- recognition: how a reader can recognise this in real life (may use "- " bullet lines).
- defensiveInsight: how a reader can protect themselves or think more clearly (may use "- " bullet lines).
- reflection: one thought-provoking question for the reader.
- evidenceLevel: exactly one of "Strong evidence", "Moderate evidence", "Debated", "Historical concept".

Tone: serious, warm, cinematic but never melodramatic. Depth over decoration. Plain text only —
no markdown headings, no asterisks.`;
}

export function translatePrompt(content: TopicContent) {
  return `Translate the following Hinglish manuscript page into natural, professional English.

Rules:
- Preserve every field, all paragraph breaks, all bullet lines and all examples.
- Do NOT shorten, summarise or omit anything. Same depth, same number of paragraphs.
- Keep the meaning, nuance and educational framing exactly.
- Keep evidenceLevel as one of "Strong evidence", "Moderate evidence", "Debated", "Historical concept".
- Plain text only.

Page (JSON):
${JSON.stringify(content)}`;
}
