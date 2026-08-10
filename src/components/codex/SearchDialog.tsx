import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { books } from "@/data/codex";

type Result = {
  bookId: string;
  bookTitle: string;
  path: string;
  chapterSlug: string;
  chapterNumber: number;
  chapterTitle: string;
  topic?: string;
};

const index: Result[] = books.flatMap((book) =>
  book.chapters.flatMap((chapter) => [
    {
      bookId: book.id,
      bookTitle: book.title,
      path: book.path,
      chapterSlug: chapter.slug,
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
    },
    ...chapter.topics.map((topic) => ({
      bookId: book.id,
      bookTitle: book.title,
      path: book.path,
      chapterSlug: chapter.slug,
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
      topic,
    })),
  ]),
);

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return index
      .filter(
        (r) =>
          (r.topic ?? "").toLowerCase().includes(q) ||
          r.chapterTitle.toLowerCase().includes(q) ||
          r.bookTitle.toLowerCase().includes(q),
      )
      .slice(0, 24);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-obsidian/85 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search the Codex"
      onClick={onClose}
    >
      <div
        className="gothic-frame w-full max-w-2xl bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="size-4 shrink-0 text-crimson" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, topics, ideas..."
            className="min-w-0 flex-1 bg-transparent font-ui text-base uppercase tracking-widest text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="shrink-0 text-muted-foreground transition-colors hover:text-crimson"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-[52vh] overflow-y-auto">
          {query.trim().length < 2 ? (
            <p className="px-4 py-6 font-body text-sm text-muted-foreground">
              Type at least two letters. Try "gaslighting", "stoicism" or "bias".
            </p>
          ) : results.length === 0 ? (
            <p className="px-4 py-6 font-body text-sm text-muted-foreground">
              The Codex holds no page by that name.
            </p>
          ) : (
            <ul>
              {results.map((r, i) => (
                <li key={`${r.bookId}-${r.chapterSlug}-${r.topic ?? "chapter"}-${i}`}>
                  <button
                    className="group flex w-full flex-col items-start gap-1 border-b border-border/50 px-4 py-3 text-left transition-colors hover:bg-secondary/60"
                    onClick={() => {
                      onClose();
                      void navigate({
                        to: `${r.path}/$chapter`,
                        params: { chapter: r.chapterSlug },
                        search: { topic: r.topic ?? "" },
                      });

                    }}
                  >
                    <span className="font-ui text-[0.68rem] uppercase tracking-[0.22em] text-bronze/80">
                      {r.bookId === "manipulation" ? "Manipulation" : "Philosophy"} —
                      Chapter {String(r.chapterNumber).padStart(2, "0")}
                    </span>
                    <span className="font-title text-base text-foreground group-hover:text-crimson">
                      {r.topic ?? r.chapterTitle}
                    </span>
                    {r.topic ? (
                      <span className="font-body text-xs text-muted-foreground">
                        {r.chapterTitle}
                      </span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
