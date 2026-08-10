import { Link, useNavigate } from "@tanstack/react-router";
import {
  Bookmark as BookmarkIcon,
  ChevronLeft,
  ChevronRight,
  List,
  Minus,
  Plus,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Ornament } from "@/components/codex/Ornament";
import { SearchDialog } from "@/components/codex/SearchDialog";
import { TopicPage } from "@/components/codex/TopicPage";
import type { CodexBook, Chapter } from "@/data/codex";
import { useCodex, topicKey } from "@/hooks/use-codex";
import { useCodexSound } from "@/hooks/use-codex-sound";
import { cn } from "@/lib/utils";

export function ChapterReader({
  book,
  chapter,
  initialTopic,
}: {
  book: CodexBook;
  chapter: Chapter;
  initialTopic?: string;
}) {
  const codex = useCodex();
  const navigate = useNavigate();
  const { pageTurn } = useCodexSound(codex.sound);

  const startIndex = Math.max(
    0,
    initialTopic ? chapter.topics.indexOf(initialTopic) : 0,
  );
  const [index, setIndex] = useState(startIndex);
  const [tocOpen, setTocOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [flipKey, setFlipKey] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  useEffect(() => {
    setIndex(Math.max(0, initialTopic ? chapter.topics.indexOf(initialTopic) : 0));
  }, [chapter.slug, initialTopic, chapter.topics]);

  useEffect(() => {
    codex.setLastChapter({
      bookId: book.id,
      chapterSlug: chapter.slug,
      chapterTitle: chapter.title,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book.id, chapter.slug]);

  const topic = chapter.topics[index] ?? chapter.topics[0]!;
  const chapterIndex = book.chapters.findIndex((c) => c.slug === chapter.slug);
  const prevChapter = book.chapters[chapterIndex - 1];
  const nextChapter = book.chapters[chapterIndex + 1];

  const markId = topicKey(book.id, chapter.slug, topic);
  const isMarked = codex.bookmarks.some((b) => b.id === markId);

  const chapterProgress = useMemo(() => {
    const done = chapter.topics.filter((t) =>
      codex.visitedTopics.includes(topicKey(book.id, chapter.slug, t)),
    ).length;
    return Math.round((done / chapter.topics.length) * 100);
  }, [codex.visitedTopics, chapter.topics, chapter.slug, book.id]);

  const turn = (dir: "next" | "prev") => {
    setDirection(dir);
    pageTurn();
    setFlipKey((k) => k + 1);
    if (dir === "next") {
      if (index < chapter.topics.length - 1) setIndex(index + 1);
      else if (nextChapter)
        void navigate({
          to: `${book.path}/$chapter`,
          params: { chapter: nextChapter.slug },
          search: { topic: "" },
        });
    } else {
      if (index > 0) setIndex(index - 1);
      else if (prevChapter)
        void navigate({
          to: `${book.path}/$chapter`,
          params: { chapter: prevChapter.slug },
          search: { topic: "" },
        });
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") turn("next");
      if (e.key === "ArrowLeft") turn("prev");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, chapter.slug]);

  const canPrev = index > 0 || Boolean(prevChapter);
  const canNext = index < chapter.topics.length - 1 || Boolean(nextChapter);

  return (
    <div className="relative z-10 mx-auto w-full max-w-[92rem] px-3 pb-16 pt-5 sm:px-6">
      {/* top bar */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:flex-wrap sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to={book.path}
            className="shrink-0 border border-border p-2 text-bronze transition-colors hover:border-crimson hover:text-crimson"
            aria-label="Back to chapters"
          >
            <ChevronLeft className="size-4" />
          </Link>
          <div className="min-w-0">
            <p className="truncate font-ui text-[0.62rem] uppercase tracking-[0.3em] text-bronze/70">
              {book.title}
            </p>
            <h1 className="truncate font-display text-xl text-foreground sm:text-2xl">
              {chapter.title}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search the Codex"
            className="border border-border p-2 text-bronze transition-colors hover:border-crimson hover:text-crimson"
          >
            <Search className="size-4" />
          </button>
          <button
            onClick={() => codex.setFontScale(codex.fontScale - 0.08)}
            aria-label="Decrease text size"
            className="border border-border p-2 text-bronze transition-colors hover:border-crimson hover:text-crimson"
          >
            <Minus className="size-4" />
          </button>
          <button
            onClick={() => codex.setFontScale(codex.fontScale + 0.08)}
            aria-label="Increase text size"
            className="border border-border p-2 text-bronze transition-colors hover:border-crimson hover:text-crimson"
          >
            <Plus className="size-4" />
          </button>
          <button
            onClick={codex.toggleSound}
            aria-label={codex.sound ? "Mute ambience" : "Enable ambience"}
            className={cn(
              "border border-border p-2 transition-colors hover:border-crimson",
              codex.sound ? "text-crimson" : "text-bronze hover:text-crimson",
            )}
          >
            {codex.sound ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </button>
          <button
            onClick={() =>
              codex.toggleBookmark({
                id: markId,
                bookId: book.id,
                bookTitle: book.title,
                chapterSlug: chapter.slug,
                chapterTitle: chapter.title,
                topic,
              })
            }
            aria-label={isMarked ? "Remove mark" : "Mark this page"}
            className={cn(
              "border border-border p-2 transition-colors hover:border-crimson",
              isMarked ? "text-crimson" : "text-bronze hover:text-crimson",
            )}
          >
            <BookmarkIcon className={cn("size-4", isMarked && "fill-current")} />
          </button>
          <button
            onClick={() => setTocOpen(true)}
            aria-label="Table of contents"
            className="border border-border p-2 text-bronze transition-colors hover:border-crimson hover:text-crimson"
          >
            <List className="size-4" />
          </button>
        </div>
      </div>

      {/* progress */}
      <div className="mt-4 flex items-center gap-3">
        <div className="h-1 min-w-0 flex-1 bg-secondary">
          <div
            className="h-full bg-gradient-to-r from-blood to-ember transition-all duration-500"
            style={{ width: `${chapterProgress}%` }}
          />
        </div>
        <span className="shrink-0 font-ui text-[0.62rem] uppercase tracking-[0.24em] text-bronze/80">
          {chapterProgress}% read
        </span>
      </div>

      {/* the spread */}
      <div className="relative mt-6 grid gap-4 lg:grid-cols-[0.82fr_1.18fr] lg:gap-0">
        {/* left page — context */}
        <aside
          key={`l-${flipKey}`}
          className="parchment-surface burnt-edge grain-overlay animate-page-in-left hidden overflow-hidden p-8 lg:block lg:rounded-l-sm"
        >
          <p className="font-ui text-[0.62rem] uppercase tracking-[0.3em] text-ink/50">
            Chapter {String(chapter.number).padStart(2, "0")}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink">
            {chapter.title}
          </h2>
          <p className="mt-3 font-script text-2xl text-blood/90">{chapter.subtitle}</p>
          <Ornament className="my-6 text-blood/50" />

          <p className="font-ui text-[0.62rem] uppercase tracking-[0.28em] text-ink/50">
            Pages of this chapter
          </p>
          <ol className="mt-3 space-y-2">
            {chapter.topics.map((t, i) => {
              const visited = codex.visitedTopics.includes(
                topicKey(book.id, chapter.slug, t),
              );
              return (
                <li key={t}>
                  <button
                    onClick={() => {
                      setDirection(i > index ? "next" : "prev");
                      pageTurn();
                      setFlipKey((k) => k + 1);
                      setIndex(i);
                    }}
                    className={cn(
                      "flex w-full items-baseline gap-3 border-l-2 py-1 pl-3 text-left font-body transition-colors",
                      i === index
                        ? "border-blood text-ink"
                        : "border-transparent text-ink-soft hover:border-blood/40 hover:text-ink",
                    )}
                  >
                    <span className="font-ui text-[0.68rem] tracking-widest text-ink/45">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={cn(i === index && "font-semibold")}>{t}</span>
                    {visited ? (
                      <span aria-hidden className="ml-auto size-1.5 rotate-45 bg-blood/60" />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>

          {prevChapter ? (
            <p className="mt-8 font-body text-sm italic text-ink-soft">
              Previously: {prevChapter.title}
            </p>
          ) : null}
        </aside>

        {/* spine */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-[41%] hidden w-8 -translate-x-1/2 bg-[linear-gradient(90deg,oklch(0_0_0/0.55),oklch(0_0_0/0.05)_45%,oklch(0_0_0/0.55))] lg:block"
        />

        {/* right page — content */}
        <div
          key={`r-${flipKey}`}
          className={cn(
            "parchment-surface burnt-edge grain-overlay overflow-hidden px-5 py-8 sm:px-10 sm:py-12 lg:rounded-r-sm",
            direction === "next" ? "animate-page-in" : "animate-page-in-left",
          )}
        >
          <TopicPage
            bookId={book.id}
            bookTitle={book.title}
            chapter={chapter}
            topic={topic}
            topicIndex={index}
            topicCount={chapter.topics.length}
            onPrevious={() => turn("prev")}
          />
        </div>
      </div>

      {/* page controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={() => turn("prev")}
          disabled={!canPrev}
          className="inline-flex items-center gap-2 border border-border px-4 py-2.5 font-ui text-[0.68rem] uppercase tracking-[0.24em] text-bronze transition-colors hover:border-crimson hover:text-crimson disabled:opacity-35"
        >
          <ChevronLeft className="size-4" /> Prev
        </button>
        <span className="font-ui text-xs uppercase tracking-[0.24em] text-bronze/80">
          {String(index + 1).padStart(2, "0")} / {chapter.topics.length}
        </span>
        <button
          onClick={() => turn("next")}
          disabled={!canNext}
          className="inline-flex items-center gap-2 border border-border px-4 py-2.5 font-ui text-[0.68rem] uppercase tracking-[0.24em] text-bronze transition-colors hover:border-crimson hover:text-crimson disabled:opacity-35"
        >
          Next <ChevronRight className="size-4" />
        </button>
      </div>

      {/* table of contents drawer */}
      {tocOpen ? (
        <div
          className="fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-sm"
          onClick={() => setTocOpen(false)}
        >
          <div
            className="parchment-surface grain-overlay absolute inset-y-0 left-0 w-[88%] max-w-md overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl text-ink">Table of Contents</h3>
              <button
                onClick={() => setTocOpen(false)}
                aria-label="Close contents"
                className="text-ink/60 hover:text-blood"
              >
                <X className="size-5" />
              </button>
            </div>
            <Ornament className="my-5 text-blood/50" />
            <ol className="space-y-1">
              {book.chapters.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`${book.path}/$chapter`}
                    params={{ chapter: c.slug }}
                    search={{ topic: "" }}
                    onClick={() => setTocOpen(false)}
                    className={cn(
                      "flex items-baseline gap-3 border-l-2 py-2 pl-3 font-body transition-colors",
                      c.slug === chapter.slug
                        ? "border-blood text-ink"
                        : "border-transparent text-ink-soft hover:border-blood/40 hover:text-ink",
                    )}
                  >
                    <span className="font-ui text-[0.68rem] tracking-widest text-ink/45">
                      {String(c.number).padStart(2, "0")}
                    </span>
                    <span>{c.title}</span>
                  </Link>
                </li>
              ))}
            </ol>

            {codex.bookmarks.length > 0 ? (
              <div className="mt-8">
                <h4 className="font-ui text-[0.66rem] uppercase tracking-[0.3em] text-blood/80">
                  My Marks
                </h4>
                <ul className="mt-3 space-y-2">
                  {codex.bookmarks.map((b) => (
                    <li key={b.id}>
                      <Link
                        to={`/${b.bookId}/$chapter`}
                        params={{ chapter: b.chapterSlug }}
                        search={{ topic: b.topic }}
                        onClick={() => setTocOpen(false)}
                        className="block font-body text-sm text-ink-soft hover:text-blood"
                      >
                        {b.topic}
                        <span className="block font-ui text-[0.6rem] uppercase tracking-[0.2em] text-ink/40">
                          {b.chapterTitle}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
