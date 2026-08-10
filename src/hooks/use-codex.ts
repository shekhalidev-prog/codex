import { useCallback, useEffect, useState } from "react";

import type { TopicContent } from "@/ai/prompts";

const KEY = "codex-of-fallen:v1";

export type Bookmark = {
  id: string;
  bookId: string;
  bookTitle: string;
  chapterSlug: string;
  chapterTitle: string;
  topic: string;
  createdAt: number;
};

type CodexState = {
  opened: boolean;
  visitedTopics: string[];
  bookmarks: Bookmark[];
  lastChapter: { bookId: string; chapterSlug: string; chapterTitle: string } | null;
  fontScale: number;
  sound: boolean;
  cache: Record<string, { hinglish?: TopicContent; english?: TopicContent }>;
};

const initialState: CodexState = {
  opened: false,
  visitedTopics: [],
  bookmarks: [],
  lastChapter: null,
  fontScale: 1,
  sound: false,
  cache: {},
};

type Listener = (state: CodexState) => void;

let state: CodexState = initialState;
let hydrated = false;
const listeners = new Set<Listener>();

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...initialState, ...(JSON.parse(raw) as CodexState) };
  } catch {
    state = initialState;
  }
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable — session-only */
  }
}

function setState(update: (prev: CodexState) => CodexState) {
  state = update(state);
  persist();
  listeners.forEach((l) => l(state));
}

export function topicKey(bookId: string, chapterSlug: string, topic: string) {
  return `${bookId}::${chapterSlug}::${topic}`;
}

export function useCodex() {
  const [snapshot, setSnapshot] = useState<CodexState>(initialState);

  useEffect(() => {
    hydrate();
    setSnapshot(state);
    const listener: Listener = (next) => setSnapshot({ ...next });
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const markOpened = useCallback(() => {
    setState((prev) => (prev.opened ? prev : { ...prev, opened: true }));
  }, []);

  const visitTopic = useCallback((key: string) => {
    setState((prev) =>
      prev.visitedTopics.includes(key)
        ? prev
        : { ...prev, visitedTopics: [...prev.visitedTopics, key] },
    );
  }, []);

  const setLastChapter = useCallback((value: CodexState["lastChapter"]) => {
    setState((prev) => ({ ...prev, lastChapter: value }));
  }, []);

  const toggleBookmark = useCallback((mark: Omit<Bookmark, "createdAt">) => {
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === mark.id);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((b) => b.id !== mark.id)
          : [...prev.bookmarks, { ...mark, createdAt: Date.now() }],
      };
    });
  }, []);

  const setFontScale = useCallback((value: number) => {
    setState((prev) => ({
      ...prev,
      fontScale: Math.min(1.5, Math.max(0.85, Number(value.toFixed(2)))),
    }));
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => ({ ...prev, sound: !prev.sound }));
  }, []);

  const cacheTopic = useCallback(
    (key: string, lang: "hinglish" | "english", content: TopicContent) => {
      setState((prev) => ({
        ...prev,
        cache: { ...prev.cache, [key]: { ...prev.cache[key], [lang]: content } },
      }));
    },
    [],
  );

  return {
    ...snapshot,
    markOpened,
    visitTopic,
    setLastChapter,
    toggleBookmark,
    setFontScale,
    toggleSound,
    cacheTopic,
  };
}
