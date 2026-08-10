import { createFileRoute, Link } from "@tanstack/react-router";
import { BookMarked, Search } from "lucide-react";
import { useState } from "react";

import sigilDeveloper from "@/assets/sigil-developer.png";
import sigilManipulation from "@/assets/sigil-manipulation.png";
import sigilPhilosophy from "@/assets/sigil-philosophy.png";
import { AtmosphereLayer } from "@/components/codex/AtmosphereLayer";
import { Ornament } from "@/components/codex/Ornament";
import { SearchDialog } from "@/components/codex/SearchDialog";
import { totalTopicCount } from "@/data/codex";
import { useCodex } from "@/hooks/use-codex";

export const Route = createFileRoute("/codex")({
  head: () => ({
    meta: [
      { title: "The Archive — Codex of Fallen" },
      {
        name: "description",
        content:
          "Three sections of the Codex of Fallen: Manipulation, Philosophy and the developer behind the archive.",
      },
      { property: "og:title", content: "The Archive — Codex of Fallen" },
      {
        property: "og:description",
        content: "Manipulation, Philosophy, and the mind behind the Codex.",
      },
    ],
  }),
  component: Dashboard,
});

const sections = [
  {
    index: "01",
    label: "Manipulation",
    to: "/manipulation" as const,
    sigil: sigilManipulation,
    subtitle: "Understanding the hidden mechanisms of human influence.",
    description:
      "Persuasion, cognitive bias, social pressure, gaslighting, dark patterns aur psychological defense — 15 chapters written for awareness, not exploitation.",
  },
  {
    index: "02",
    label: "Philosophy",
    to: "/philosophy" as const,
    sigil: sigilPhilosophy,
    subtitle: "Ideas that shaped the way humanity thinks.",
    description:
      "Machiavelli, Socrates, Plato, Aristotle, Nietzsche, the Stoics, Sun Tzu aur society ka wo purana sawaal — power, morality, freedom aur meaning.",
  },
  {
    index: "03",
    label: "About Developer",
    to: "/about" as const,
    sigil: sigilDeveloper,
    subtitle: "The mind behind the Codex.",
    description:
      "Suhail Ali — why this archive exists, aur AI ko interactive storytelling ke saath jodne ka iraada.",
  },
];

function Dashboard() {
  const codex = useCodex();
  const [searchOpen, setSearchOpen] = useState(false);

  const explored = codex.visitedTopics.length;
  const progress = Math.min(100, Math.round((explored / totalTopicCount) * 100));
  const chaptersTouched = new Set(
    codex.visitedTopics.map((k) => k.split("::").slice(0, 2).join("::")),
  ).size;

  return (
    <main className="relative min-h-screen px-4 pb-20 pt-10 sm:px-8">
      <AtmosphereLayer />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <header className="text-center">
          <h1 className="font-display text-4xl leading-tight text-ivory text-glow-crimson sm:text-6xl">
            Codex of Fallen
          </h1>
          <p className="mt-3 font-script text-xl text-bronze sm:text-2xl">
            Written by Suhail Ali
          </p>
          <Ornament className="my-6" />
          <p className="mx-auto max-w-xl font-body text-sm leading-relaxed text-muted-foreground sm:text-base">
            Choose a volume. Every page is written by the Codex itself, in Hinglish, and can
            be turned into English whenever you wish.
          </p>
        </header>

        {/* progress ledger */}
        <div className="gothic-frame mt-10 bg-card/70 p-5 sm:p-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
            <div className="min-w-0">
              <p className="font-ui text-[0.66rem] uppercase tracking-[0.3em] text-bronze/80">
                Codex Progress
              </p>
              <p className="mt-1 font-display text-2xl text-crimson">
                {progress}% Complete
              </p>
            </div>
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 border border-border px-4 py-2.5 font-ui text-[0.66rem] uppercase tracking-[0.24em] text-bronze transition-colors hover:border-crimson hover:text-crimson"
            >
              <Search className="size-3.5" /> Search
            </button>
          </div>

          <div className="mt-4 h-1.5 bg-secondary">
            <div
              className="h-full bg-gradient-to-r from-blood to-ember transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Topics explored", `${explored}`],
              ["Chapters opened", `${chaptersTouched}`],
              ["My Marks", `${codex.bookmarks.length}`],
              ["Last opened", codex.lastChapter?.chapterTitle ?? "—"],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="font-ui text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="truncate font-title text-base text-foreground">{value}</dd>
              </div>
            ))}
          </dl>

          {codex.lastChapter ? (
            <Link
              to={`/${codex.lastChapter.bookId}/$chapter`}
              params={{ chapter: codex.lastChapter.chapterSlug }}
              search={{ topic: "" }}
              className="mt-5 inline-flex items-center gap-2 font-ui text-[0.66rem] uppercase tracking-[0.26em] text-crimson underline-offset-4 hover:underline"
            >
              <BookMarked className="size-3.5" /> Continue reading
            </Link>
          ) : null}
        </div>

        {/* three sections */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {sections.map((s, i) => (
            <Link
              key={s.label}
              to={s.to}
              className="parchment-surface burnt-edge grain-overlay animate-float-slow group relative flex flex-col overflow-hidden p-7 transition-transform duration-500 hover:-translate-y-1.5"
              style={{ animationDelay: `${i * 1.3}s` }}
            >
              <span className="font-ui text-[0.66rem] uppercase tracking-[0.34em] text-ink/50">
                {s.index}
              </span>
              <h2 className="mt-2 font-display text-3xl leading-tight text-ink">
                {s.label}
              </h2>
              <p className="mt-2 font-script text-xl text-blood">{s.subtitle}</p>

              <img
                src={s.sigil}
                alt=""
                aria-hidden
                loading="lazy"
                width={768}
                height={768}
                className="mx-auto my-6 w-32 opacity-70 mix-blend-multiply transition-transform duration-700 group-hover:rotate-6"
              />

              <p className="font-body text-sm leading-relaxed text-ink-soft">
                {s.description}
              </p>

              <span className="mt-6 inline-block border border-blood/40 px-4 py-2 text-center font-ui text-[0.64rem] uppercase tracking-[0.26em] text-blood transition-colors group-hover:bg-blood/10">
                Enter
              </span>
            </Link>
          ))}
        </div>

        {/* marks */}
        {codex.bookmarks.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-display text-2xl text-ivory">My Marks</h2>
            <Ornament className="my-5" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {codex.bookmarks.map((b) => (
                <li key={b.id}>
                  <Link
                    to={`/${b.bookId}/$chapter`}
                    params={{ chapter: b.chapterSlug }}
                    search={{ topic: b.topic }}
                    className="block border border-border bg-card/60 p-4 transition-colors hover:border-crimson"
                  >
                    <p className="font-ui text-[0.6rem] uppercase tracking-[0.24em] text-bronze/70">
                      {b.chapterTitle}
                    </p>
                    <p className="mt-1 font-title text-base text-foreground">{b.topic}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="mt-16 text-center">
          <Ornament className="mb-5" />
          <p className="font-body text-xs text-muted-foreground">
            An ancient forbidden manuscript brought to life by artificial intelligence.
          </p>
          <p className="mt-2 font-ui text-[0.62rem] uppercase tracking-[0.3em] text-bronze/60">
            Codex of Fallen · Suhail Ali
          </p>
        </footer>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </main>
  );
}
