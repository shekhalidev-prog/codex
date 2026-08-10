import { createFileRoute } from "@tanstack/react-router";

import { BookLanding } from "@/components/codex/BookLanding";
import { philosophyBook } from "@/data/codex";

export const Route = createFileRoute("/philosophy/")({
  head: () => ({
    meta: [
      { title: "The Philosophy Codex — Thinkers, Power and Meaning" },
      {
        name: "description",
        content:
          "Machiavelli, Socrates, Plato, Aristotle, Nietzsche, the Stoics, Sun Tzu and the philosophy of society.",
      },
      { property: "og:title", content: "The Philosophy Codex" },
      {
        property: "og:description",
        content: "Ideas that shaped the way humanity thinks.",
      },
    ],
  }),
  component: () => <BookLanding book={philosophyBook} />,
});
