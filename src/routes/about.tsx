import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, Instagram } from "lucide-react";

import sigilDeveloper from "@/assets/sigil-developer.png";

import { AtmosphereLayer } from "@/components/codex/AtmosphereLayer";
import { Ornament } from "@/components/codex/Ornament";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Developer — Suhail Ali · Codex of Fallen" },
      {
        name: "description",
        content:
          "Suhail Ali built Codex of Fallen as an experimental AI-powered educational archive on psychology and philosophy.",
      },
      { property: "og:title", content: "About the Developer — Suhail Ali" },
      {
        property: "og:description",
        content: "The mind behind the Codex of Fallen.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="relative min-h-screen px-4 pb-20 pt-8 sm:px-8">
      <AtmosphereLayer />

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <Link
          to="/codex"
          className="inline-flex items-center gap-2 border border-border px-3 py-2 font-ui text-[0.64rem] uppercase tracking-[0.26em] text-bronze transition-colors hover:border-crimson hover:text-crimson"
        >
          <ChevronLeft className="size-3.5" /> The Archive
        </Link>

        <article className="parchment-surface burnt-edge grain-overlay mt-8 overflow-hidden px-5 py-10 sm:px-12 sm:py-14">
          <header className="text-center">
            <p className="font-ui text-[0.66rem] uppercase tracking-[0.32em] text-ink/50">
              03 — The mind behind the Codex
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
              About the Developer
            </h1>
            <p className="mt-3 font-script text-2xl text-blood">Suhail Ali</p>
            <Ornament className="mt-6 text-blood/60" />
          </header>

          <div className="mt-9 flex flex-col items-center gap-8 sm:flex-row sm:items-start">
            <figure className="shrink-0">
              <div className="gothic-frame relative overflow-hidden bg-obsidian p-1.5">
                <img
                  src="/suhail-ali.jpg"
                  alt="Portrait of Suhail Ali, developer of Codex of Fallen"
                  loading="lazy"
                  width={768}
                  height={1200}
                  className="h-auto w-[13rem] object-cover contrast-[1.05] saturate-[0.75] sepia-[0.18] sm:w-[15rem]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_45%,oklch(0.15_0.05_35/0.72)_100%)]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(200deg,color-mix(in_oklab,var(--ember)_16%,transparent),transparent_55%)]"
                />
              </div>
              <figcaption className="mt-3 text-center font-script text-xl text-blood/80">
                Suhail Ali
              </figcaption>
            </figure>

            <div className="min-w-0 font-body text-[1.02rem] leading-[1.85] text-ink">
              <p className="drop-cap">
                Suhail Ali is the developer and author behind Codex of Fallen. He built this
                archive as an experiment: kya complex psychological aur philosophical ideas
                ko itna interesting banaya ja sakta hai ki log unhe apni marzi se padhein?
                The Codex is his answer — a digital manuscript instead of a textbook.
              </p>
              <p className="mt-4">
                His interest sits where artificial intelligence, technology, psychology,
                philosophy aur creative digital experiences meet. Codex of Fallen combines
                all of them: an AI writes each page on demand, and the interface is designed
                to feel like an ancient forbidden book rather than a website.
              </p>
              <p className="mt-4">
                The purpose is educational. The Manipulation volume exists so readers can
                recognise influence and protect themselves, not so anyone can practise it on
                others. The Philosophy volume presents thinkers historically and critically,
                and leaves the conclusions to the reader.
              </p>
              <p className="mt-4">
                The larger goal is to bring AI and interactive storytelling together — to
                make difficult subjects easier to explore, one page at a time.
              </p>
            </div>
          </div>

          <img
            src={sigilDeveloper}
            alt=""
            aria-hidden
            loading="lazy"
            width={768}
            height={768}
            className="mx-auto mt-10 w-24 opacity-60 mix-blend-multiply"
          />

          <section className="mt-6 text-center">
            <h2 className="font-display text-2xl text-ink">Contact the Developer</h2>
            <p className="mt-2 font-body text-sm text-ink-soft">
              The Codex has one door. Knock there.
            </p>
            <a
              href="https://instagram.com/_ig_suhail_37"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-3 border border-blood/60 bg-blood/10 px-6 py-3.5 font-ui text-xs uppercase tracking-[0.28em] text-blood transition-all hover:bg-blood/20 hover:tracking-[0.32em]"
            >
              <Instagram className="size-4 shrink-0" />
              Instagram · _ig_suhail_37
            </a>
          </section>

          <Ornament className="mt-10 text-blood/50" />
          <p className="mt-5 text-center font-script text-xl text-blood/80">
            An ancient forbidden manuscript brought to life by artificial intelligence.
          </p>
        </article>
      </div>
    </main>
  );
}
