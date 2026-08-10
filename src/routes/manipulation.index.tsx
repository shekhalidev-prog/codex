import { createFileRoute } from "@tanstack/react-router";

import { BookLanding } from "@/components/codex/BookLanding";
import { manipulationBook } from "@/data/codex";

export const Route = createFileRoute("/manipulation/")({
  head: () => ({
    meta: [
      { title: "The Manipulation Codex — 15 Chapters on Influence" },
      {
        name: "description",
        content:
          "Fifteen chapters on manipulation, persuasion, cognitive bias, gaslighting, dark patterns and psychological defense.",
      },
      { property: "og:title", content: "The Manipulation Codex" },
      {
        property: "og:description",
        content: "Understanding the hidden mechanisms of human influence.",
      },
    ],
  }),
  component: () => <BookLanding book={manipulationBook} />,
});
