import { Link, useNavigate } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import bookCover from "@/assets/codex-book.jpg";
import { AtmosphereLayer } from "@/components/codex/AtmosphereLayer";
import { Ornament } from "@/components/codex/Ornament";
import { useCodex } from "@/hooks/use-codex";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Codex of Fallen — An AI-Written Dark Grimoire" },
      {
        name: "description",
        content:
          "Open the Codex of Fallen by Suhail Ali: an AI-written gothic manuscript on manipulation, psychology and philosophy.",
      },
      { property: "og:title", content: "Codex of Fallen — Written by Suhail Ali" },
      {
        property: "og:description",
        content:
          "An ancient forbidden manuscript brought to life by artificial intelligence.",
      },
    ],
  }),
  component: Gate,
});

function Gate() {
  const navigate = useNavigate();
  const codex = useCodex();
  const [opening, setOpening] = useState(false);

  const open = () => {
    setOpening(true);
    codex.markOpened();
    setTimeout(() => void navigate({ to: "/codex" }), 1150);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-14">
      <AtmosphereLayer />

      {opening ? (
        <div
          aria-hidden
          className="animate-red-flash pointer-events-none fixed inset-0 z-40 bg-[radial-gradient(circle_at_50%_55%,var(--ember),transparent_70%)]"
        />
      ) : null}

      <div
        className={[
          "relative z-10 flex w-full max-w-2xl flex-col items-center text-center transition-all duration-1000",
          opening ? "scale-110 opacity-0 blur-sm" : "scale-100 opacity-100",
        ].join(" ")}
      >
        <div className="animate-rise animate-float-slow relative">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 scale-110 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--ember)_28%,transparent),transparent_65%)] blur-2xl"
          />
          <img
            src={bookCover}
            alt="An ancient chained grimoire resting on stone, its crimson sigil glowing in candlelight"
            width={1280}
            height={960}
            className="gothic-frame w-[min(78vw,30rem)] object-cover"
          />
        </div>

        <h1 className="animate-rise mt-10 font-display text-5xl leading-[1.05] text-ivory text-glow-crimson [animation-delay:0.25s] sm:text-7xl">
          Codex of Fallen
        </h1>
        <p className="animate-rise mt-4 font-script text-2xl text-bronze [animation-delay:0.45s] sm:text-3xl">
          Written by Suhail Ali
        </p>

        <Ornament className="animate-rise my-7 [animation-delay:0.55s]" />

        <p className="animate-rise max-w-md font-body text-base leading-relaxed text-muted-foreground [animation-delay:0.6s]">
          Manipulation, psychology aur philosophy ka ek digital grimoire — written page by
          page by artificial intelligence, for those who would rather understand influence
          than be moved by it.
        </p>

        <button
          onClick={open}
          disabled={opening}
          className="animate-rise crimson-glow group mt-9 inline-flex items-center gap-3 border border-crimson/70 bg-crimson/15 px-8 py-4 font-ui text-sm uppercase tracking-[0.34em] text-ivory transition-all duration-300 [animation-delay:0.7s] hover:bg-crimson/30 hover:tracking-[0.4em] disabled:opacity-70"
        >
          {opening ? "Opening the Codex..." : "Open the Codex"}
        </button>

        {codex.opened ? (
          <Link
            to="/codex"
            className="mt-5 font-ui text-[0.66rem] uppercase tracking-[0.28em] text-bronze/70 underline-offset-4 transition-colors hover:text-crimson hover:underline"
          >
            Skip the opening
          </Link>
        ) : null}
      </div>
    </main>
  );
}
