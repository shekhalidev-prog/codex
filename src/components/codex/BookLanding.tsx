import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";

import { AtmosphereLayer } from "@/components/codex/AtmosphereLayer";
import { Ornament } from "@/components/codex/Ornament";
import type { CodexBook } from "@/data/codex";
import { topicKey, useCodex } from "@/hooks/use-codex";

export function BookLanding({ book }: { book: CodexBook }) {
  const codex = useCodex();

  return (
    <main className="relative min-h-screen px-4 pb-20 pt-8 sm:px-8">
      <AtmosphereLayer />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <Link
          to="/codex"
          className="inline-flex items-center gap-2 border border-border px-3 py-2 font-ui text-[0.64rem] uppercase tracking-[0.26em] text-bronze transition-colors hover:border-crimson hover:text-crimson"
        >
          <ChevronLeft className="size-3.5" /> The Archive
        </Link>

        <header className="mt-8 text-center">
          <h1 className="font-display text-4xl leading-tight text-ivory text-glow-crimson sm:text-6xl">
            {book.title}
          </h1>
          <p className="mt-3 font-script text-xl text-bronze sm:text-2xl">
            {book.subtitle}
          </p>
          <Ornament className="my-6" />
          <p className="mx-auto max-w-2xl font-body text-sm leading-relaxed text-muted-foreground sm:text-base">
            {book.description}
          </p>
        </header>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {book.chapters.map((chapter) => {
            const done = chapter.topics.filter((t) =>
              codex.visitedTopics.includes(topicKey(book.id, chapter.slug, t)),
            ).length;
            const pct = Math.round((done / chapter.topics.length) * 100);

            return (
              <li key={chapter.slug}>
                <Link
                  to={`${book.path}/$chapter`}
                  params={{ chapter: chapter.slug }}
                  search={{ topic: "" }}
                  className="parchment-surface burnt-edge grain-overlay group flex h-full flex-col overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-1"
                >
                  <span className="font-ui text-[0.66rem] uppercase tracking-[0.3em] text-ink/50">
                    Chapter {String(chapter.number).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 font-display text-2xl leading-tight text-ink">
                    {chapter.title}
                  </h2>
                  <p className="mt-2 font-script text-lg text-blood">{chapter.subtitle}</p>

                  <ul className="mt-4 space-y-1 font-body text-sm text-ink-soft">
                    {chapter.topics.slice(0, 4).map((t) => (
                      <li key={t} className="flex gap-2">
                        <span aria-hidden className="mt-2 size-1 shrink-0 rotate-45 bg-blood/60" />
                        <span>{t}</span>
                      </li>
                    ))}
                    {chapter.topics.length > 4 ? (
                      <li className="pl-3 italic text-ink/50">
                        +{chapter.topics.length - 4} more pages
                      </li>
                    ) : null}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="h-1 bg-ink/15">
                      <div
                        className="h-full bg-blood transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="mt-3 inline-block border border-blood/40 px-4 py-2 font-ui text-[0.62rem] uppercase tracking-[0.26em] text-blood transition-colors group-hover:bg-blood/10">
                      Open chapter
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
