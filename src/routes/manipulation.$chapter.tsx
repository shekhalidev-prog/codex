import { createFileRoute, notFound } from "@tanstack/react-router";

import { AtmosphereLayer } from "@/components/codex/AtmosphereLayer";
import { ChapterReader } from "@/components/codex/ChapterReader";
import { manipulationBook } from "@/data/codex";

export const Route = createFileRoute("/manipulation/$chapter")({
  validateSearch: (search: Record<string, unknown>) => ({
    topic: typeof search["topic"] === "string" ? (search["topic"] as string) : "",
  }),
  loader: ({ params }) => {
    const chapter = manipulationBook.chapters.find((c) => c.slug === params.chapter);
    if (!chapter) throw notFound();
    return { chapterTitle: chapter.title, chapterSubtitle: chapter.subtitle };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable — Codex of Fallen" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.chapterTitle} — The Manipulation Codex`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.chapterSubtitle },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.chapterSubtitle },
      ],
    };
  },
  component: ChapterRoute,
});

function ChapterRoute() {
  const { chapter: slug } = Route.useParams();
  const { topic } = Route.useSearch();
  const chapter = manipulationBook.chapters.find((c) => c.slug === slug)!;

  return (
    <main className="relative min-h-screen">
      <AtmosphereLayer />
      <ChapterReader
        book={manipulationBook}
        chapter={chapter}
        initialTopic={topic || undefined}
      />
    </main>
  );
}
