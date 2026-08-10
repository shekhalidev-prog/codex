export type Chapter = {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  topics: string[];
};

export type CodexBook = {
  id: "manipulation" | "philosophy";
  path: "/manipulation" | "/philosophy";
  title: string;
  subtitle: string;
  description: string;
  chapters: Chapter[];
};

export const manipulationBook: CodexBook = {
  id: "manipulation",
  path: "/manipulation",
  title: "The Manipulation Codex",
  subtitle: "Understanding the hidden mechanisms of human influence.",
  description:
    "A critical, educational exploration of manipulation, persuasion, cognitive bias, social dynamics and defensive awareness.",
  chapters: [
    {
      slug: "understanding-manipulation",
      number: 1,
      title: "Understanding Manipulation",
      subtitle: "Where influence ends and manipulation begins.",
      topics: [
        "What manipulation actually means",
        "Influence vs manipulation",
        "Persuasion vs coercion",
        "Why humans influence one another",
        "Conscious vs unconscious influence",
        "Ethical boundaries",
      ],
    },
    {
      slug: "human-psychology",
      number: 2,
      title: "Human Psychology",
      subtitle: "The needs that move every decision.",
      topics: [
        "Human needs",
        "Fear",
        "Desire",
        "Belonging",
        "Status",
        "Security",
        "Validation",
        "Emotional dependency",
      ],
    },
    {
      slug: "cognitive-biases",
      number: 3,
      title: "Cognitive Biases",
      subtitle: "The quiet errors inside ordinary thinking.",
      topics: [
        "Confirmation bias",
        "Anchoring",
        "Availability heuristic",
        "Halo effect",
        "Loss aversion",
        "Sunk cost fallacy",
        "Recency effect",
      ],
    },
    {
      slug: "emotional-influence",
      number: 4,
      title: "Emotional Influence",
      subtitle: "Recognising the emotions used as levers.",
      topics: [
        "Fear",
        "Guilt",
        "Shame",
        "Anger",
        "Attraction",
        "Hope",
        "Social approval",
      ],
    },
    {
      slug: "persuasion",
      number: 5,
      title: "Persuasion",
      subtitle: "Ethical influence and its psychological roots.",
      topics: [
        "Credibility",
        "Reciprocity",
        "Social proof",
        "Commitment",
        "Consistency",
        "Authority",
        "Scarcity",
      ],
    },
    {
      slug: "social-pressure",
      number: 6,
      title: "Social Pressure",
      subtitle: "How the group rewrites the individual.",
      topics: [
        "Peer pressure",
        "Groupthink",
        "Conformity",
        "Social hierarchy",
        "Reputation",
        "Belonging",
        "Group identity",
      ],
    },
    {
      slug: "gaslighting",
      number: 7,
      title: "Gaslighting & Psychological Distortion",
      subtitle: "When reality itself is contested.",
      topics: [
        "What gaslighting is",
        "Common warning signs",
        "Memory manipulation",
        "Denial",
        "Blame shifting",
        "Reality distortion",
        "How to recognize unhealthy patterns",
      ],
    },
    {
      slug: "dark-patterns",
      number: 8,
      title: "Dark Patterns",
      subtitle: "Interfaces designed against the user.",
      topics: [
        "Manipulative interfaces",
        "Hidden choices",
        "Forced continuity",
        "Fake urgency",
        "Misleading defaults",
        "Attention manipulation",
        "Social media engagement loops",
      ],
    },
    {
      slug: "manipulation-in-relationships",
      number: 9,
      title: "Manipulation in Relationships",
      subtitle: "Closeness, control and healthy boundaries.",
      topics: [
        "Emotional dependency",
        "Boundary violations",
        "Love bombing",
        "Silent treatment",
        "Guilt-based control",
        "Jealousy",
        "Possessiveness",
        "Healthy boundaries",
      ],
    },
    {
      slug: "power-and-influence",
      number: 10,
      title: "Power & Influence",
      subtitle: "Where social power actually comes from.",
      topics: [
        "Social power",
        "Authority",
        "Reputation",
        "Status",
        "Information",
        "Networks",
        "Leadership",
      ],
    },
    {
      slug: "machiavellian-thinking",
      number: 11,
      title: "Machiavellian Thinking",
      subtitle: "Political realism read historically and critically.",
      topics: [
        "Niccolo Machiavelli",
        "Political realism",
        "Power",
        "Fear and loyalty",
        "Reputation",
        "Leadership",
        "Strategy",
        "Morality vs political necessity",
      ],
    },
    {
      slug: "deception-and-misinformation",
      number: 12,
      title: "Deception & Misinformation",
      subtitle: "Why false stories travel faster than true ones.",
      topics: [
        "Why people believe false information",
        "Confirmation bias",
        "Rumors",
        "Propaganda",
        "False authority",
        "Manipulated narratives",
        "Information bubbles",
        "Digital misinformation",
      ],
    },
    {
      slug: "negotiation-and-conflict",
      number: 13,
      title: "Negotiation & Conflict",
      subtitle: "Disagreement without domination.",
      topics: [
        "Interests",
        "Positions",
        "Emotional control",
        "Active listening",
        "Framing",
        "Boundaries",
        "Win-win negotiation",
        "Conflict resolution",
      ],
    },
    {
      slug: "psychological-defense",
      number: 14,
      title: "Psychological Defense",
      subtitle: "Practical armour for the everyday mind.",
      topics: [
        "Recognizing manipulation",
        "Asking better questions",
        "Emotional regulation",
        "Boundary setting",
        "Fact checking",
        "Detecting pressure",
        "Walking away",
        "Building psychological resilience",
      ],
    },
    {
      slug: "the-manipulation-mirror",
      number: 15,
      title: "The Manipulation Mirror",
      subtitle: "The reader turns the page toward themselves.",
      topics: [
        "Why humans manipulate",
        "Why humans get manipulated",
        "Self-awareness",
        "Ethics",
        "Power and responsibility",
        "Emotional intelligence",
        "Using knowledge responsibly",
      ],
    },
  ],
};

export const philosophyBook: CodexBook = {
  id: "philosophy",
  path: "/philosophy",
  title: "The Philosophy Codex",
  subtitle: "Ideas that shaped the way humanity thinks.",
  description:
    "Thinkers, power, morality, freedom and the long argument between the individual and society.",
  chapters: [
    {
      slug: "machiavelli",
      number: 1,
      title: "Machiavelli",
      subtitle: "Power described, not endorsed.",
      topics: [
        "Power",
        "Leadership",
        "Fear",
        "Loyalty",
        "Reputation",
        "Political realism",
      ],
    },
    {
      slug: "socrates",
      number: 2,
      title: "Socrates",
      subtitle: "The question as a weapon of clarity.",
      topics: ["Questioning", "Knowledge", "Ignorance", "Self-examination"],
    },
    {
      slug: "plato",
      number: 3,
      title: "Plato",
      subtitle: "Shadows, forms and the just city.",
      topics: ["Reality", "Knowledge", "Justice", "Ideal society"],
    },
    {
      slug: "aristotle",
      number: 4,
      title: "Aristotle",
      subtitle: "Virtue as a practised habit.",
      topics: ["Virtue", "Happiness", "Ethics", "Human flourishing"],
    },
    {
      slug: "nietzsche",
      number: 5,
      title: "Nietzsche",
      subtitle: "Values questioned at their root.",
      topics: ["Will", "Morality", "Individuality", "Meaning"],
    },
    {
      slug: "marcus-aurelius",
      number: 6,
      title: "Marcus Aurelius",
      subtitle: "An emperor writing to himself.",
      topics: ["Stoicism", "Self-control", "Acceptance", "Discipline"],
    },
    {
      slug: "epictetus",
      number: 7,
      title: "Epictetus",
      subtitle: "What is yours and what is not.",
      topics: ["Control", "Emotional resilience", "Responsibility"],
    },
    {
      slug: "sun-tzu",
      number: 8,
      title: "Sun Tzu",
      subtitle: "Winning before the first move.",
      topics: ["Strategy", "Conflict", "Preparation", "Intelligence"],
    },
    {
      slug: "existentialism",
      number: 9,
      title: "Existentialism",
      subtitle: "Freedom as a burden and a gift.",
      topics: ["Freedom", "Responsibility", "Meaning", "Absurdity"],
    },
    {
      slug: "philosophy-of-society",
      number: 10,
      title: "Philosophy of Society",
      subtitle: "Kya society hamesha hamare liye beneficial hoti hai?",
      topics: [
        "Social norms",
        "Power",
        "Culture",
        "Institutions",
        "Individual vs society",
      ],
    },
  ],
};

export const books: CodexBook[] = [manipulationBook, philosophyBook];

export function getBook(id: string): CodexBook | undefined {
  return books.find((b) => b.id === id);
}

export function getChapter(bookId: string, slug: string) {
  const book = getBook(bookId);
  if (!book) return undefined;
  const chapter = book.chapters.find((c) => c.slug === slug);
  if (!chapter) return undefined;
  return { book, chapter };
}

export const totalTopicCount = books.reduce(
  (sum, book) => sum + book.chapters.reduce((s, c) => s + c.topics.length, 0),
  0,
);
