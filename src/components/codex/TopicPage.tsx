import { useServerFn } from "@tanstack/react-start";
import { Languages, RotateCcw, Undo2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import type { TopicContent } from "@/ai/prompts";
import { Ornament, Sigil } from "@/components/codex/Ornament";
import type { Chapter } from "@/data/codex";
import { topicKey, useCodex } from "@/hooks/use-codex";
import { generateTopicPage, translateTopicPage } from "@/lib/codex.functions";
import { cn } from "@/lib/utils";

function Paragraphs({ text, className }: { text: string; className?: string }) {
  const blocks = text
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className={cn("space-y-4", className)}>
      {blocks.map((block, i) => {
        const lines = block.split("\n").map((l) => l.trim());
        const isList = lines.every((l) => /^[-•*]\s+/.test(l));
        if (isList) {
          return (
            <ul key={i} className="space-y-2 pl-1">
              {lines.map((line, j) => (
                <li key={j} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rotate-45 bg-blood" />
                  <span>{line.replace(/^[-•*]\s+/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{block}</p>;
      })}
    </div>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h3 className="font-ui text-[0.7rem] uppercase tracking-[0.3em] text-blood/80">
        {label}
      </h3>
      <div className="mt-2 h-px w-full bg-gradient-to-r from-blood/45 to-transparent" />
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Writing() {
  const [dots, setDots] = useState("");
  useEffect(() => {
    const id = setInterval(() => setDots((d) => (d.length >= 3 ? "" : `${d}.`)), 420);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-20 text-ink">
      <Sigil className="size-16 opacity-80" />
      <p className="font-ui text-sm uppercase tracking-[0.34em] text-blood">
        The Codex is writing{dots}
      </p>
      <div className="w-full max-w-sm space-y-3">
        {[92, 78, 86, 64].map((w, i) => (
          <div
            key={i}
            className="h-2 animate-pulse rounded-full bg-ink/15"
            style={{ width: `${w}%`, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export function TopicPage({
  bookId,
  bookTitle,
  chapter,
  topic,
  topicIndex,
  topicCount,
  onPrevious,
}: {
  bookId: string;
  bookTitle: string;
  chapter: Chapter;
  topic: string;
  topicIndex: number;
  topicCount: number;
  onPrevious: () => void;
}) {
  const codex = useCodex();
  const key = topicKey(bookId, chapter.slug, topic);
  const cached = codex.cache[key];

  const [language, setLanguage] = useState<"hinglish" | "english">("hinglish");
  const [status, setStatus] = useState<"idle" | "loading" | "translating" | "error">(
    "idle",
  );
  const [errorText, setErrorText] = useState("");

  const generate = useServerFn(generateTopicPage);
  const translate = useServerFn(translateTopicPage);

  const load = useCallback(async () => {
    setStatus("loading");
    setErrorText("");
    try {
      const content = await generate({
        data: {
          bookTitle,
          chapterTitle: chapter.title,
          chapterSubtitle: chapter.subtitle,
          topic,
        },
      });
      codex.cacheTopic(key, "hinglish", content as TopicContent);
      codex.visitTopic(key);
      setStatus("idle");
    } catch {
      setErrorText("The Codex could not generate this page.");
      setStatus("error");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookTitle, chapter.title, chapter.subtitle, topic, key]);

  useEffect(() => {
    setLanguage("hinglish");
    setStatus("idle");
    setErrorText("");
  }, [key]);

  useEffect(() => {
    if (!cached?.hinglish && status === "idle") void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, cached?.hinglish]);

  const onToggleLanguage = async () => {
    if (!cached?.hinglish) return;
    if (language === "english") {
      setLanguage("hinglish");
      return;
    }
    if (cached.english) {
      setLanguage("english");
      return;
    }
    setStatus("translating");
    try {
      const translated = await translate({ data: cached.hinglish });
      codex.cacheTopic(key, "english", translated as TopicContent);
      setLanguage("english");
      setStatus("idle");
    } catch {
      setErrorText("The Codex could not translate this page.");
      setStatus("error");
    }
  };

  const content = language === "english" ? cached?.english : cached?.hinglish;

  if (status === "error" && !content) {
    return (
      <div className="flex flex-col items-center gap-6 py-20 text-center">
        <Sigil className="size-14 opacity-50" />
        <p className="font-title text-xl text-ink">{errorText}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => void load()}
            className="inline-flex items-center gap-2 border border-blood/50 bg-blood/10 px-5 py-2.5 font-ui text-xs uppercase tracking-[0.24em] text-blood transition-colors hover:bg-blood/20"
          >
            <RotateCcw className="size-3.5" /> Try again
          </button>
          <button
            onClick={onPrevious}
            className="inline-flex items-center gap-2 border border-ink/30 px-5 py-2.5 font-ui text-xs uppercase tracking-[0.24em] text-ink/80 transition-colors hover:bg-ink/5"
          >
            <Undo2 className="size-3.5" /> Read previous page
          </button>
        </div>
      </div>
    );
  }

  if (status === "loading" || !content) return <Writing />;

  return (
    <article style={{ fontSize: `${codex.fontScale}rem` }}>
      <header className="text-center">
        <p className="font-ui text-[0.68rem] uppercase tracking-[0.32em] text-ink/50">
          Chapter {String(chapter.number).padStart(2, "0")} · Page{" "}
          {String(topicIndex + 1).padStart(2, "0")} of {topicCount}
        </p>
        <h2 className="mt-3 font-title text-3xl leading-tight text-ink sm:text-4xl">
          {content.topicTitle}
        </h2>
        <p className="mt-3 inline-block border border-blood/35 px-3 py-1 font-ui text-[0.62rem] uppercase tracking-[0.2em] text-blood/90">
          {content.evidenceLevel}
        </p>
        <Ornament className="mt-5 text-blood/60" />
      </header>

      <div className="mt-7 font-body text-[1.02em] leading-[1.85] text-ink">
        <Paragraphs text={content.introduction} className="drop-cap" />

        <Section label="Deep Explanation">
          <Paragraphs text={content.deepExplanation} />
        </Section>

        <Section label="Example">
          <p className="border-l-2 border-blood/50 pl-4 italic text-ink-soft">
            {content.example}
          </p>
        </Section>

        <Section label="How can you recognize this?">
          <Paragraphs text={content.recognition} />
        </Section>

        <Section label="How can you protect yourself?">
          <Paragraphs text={content.defensiveInsight} />
        </Section>

        <Section label="Reflection">
          <p className="font-script text-2xl leading-snug text-blood">
            {content.reflection}
          </p>
        </Section>
      </div>

      {errorText && status === "error" ? (
        <p className="mt-6 font-ui text-xs uppercase tracking-[0.2em] text-blood">
          {errorText}
        </p>
      ) : null}

      <div className="mt-10 flex justify-center">
        <button
          onClick={() => void onToggleLanguage()}
          disabled={status === "translating"}
          className="group inline-flex w-full max-w-md items-center justify-center gap-3 border border-blood/55 bg-blood/10 px-6 py-4 font-ui text-xs uppercase tracking-[0.28em] text-blood transition-all hover:bg-blood/20 hover:tracking-[0.32em] disabled:opacity-60 sm:text-sm"
        >
          <Languages className="size-4 shrink-0" />
          {status === "translating"
            ? "The Codex is translating..."
            : language === "english"
              ? "Show Hinglish"
              : "Translate to English"}
        </button>
      </div>
    </article>
  );
}
