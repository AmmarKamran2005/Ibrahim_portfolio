import { IBRAHIM_KNOWLEDGE_DOCS, type KnowledgeDoc } from "@/data/ibrahim/knowledge";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "how",
  "i",
  "in",
  "is",
  "it",
  "of",
  "on",
  "or",
  "that",
  "the",
  "to",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
  "you",
  "your",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function termFrequency(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const token of tokens) {
    tf.set(token, (tf.get(token) ?? 0) + 1);
  }
  return tf;
}

function cosineScore(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;

  for (const value of a.values()) {
    magA += value * value;
  }

  for (const value of b.values()) {
    magB += value * value;
  }

  for (const [token, valueA] of a) {
    const valueB = b.get(token);
    if (valueB) {
      dot += valueA * valueB;
    }
  }

  if (magA === 0 || magB === 0) {
    return 0;
  }

  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function keywordBoost(query: string, doc: KnowledgeDoc): number {
  const q = query.toLowerCase();
  const text = `${doc.title} ${doc.content}`.toLowerCase();

  const boosts: Array<{ test: boolean; score: number }> = [
    {
      test:
        /uet|gpt|chatbot|assistant|rag|convex|llm|university|student/.test(q) &&
        text.includes("uet gpt"),
      score: 0.3,
    },
    {
      test:
        /nightshade|poison|obfuscat|scrap|ast|protect|watermark/.test(q) &&
        text.includes("nightshade"),
      score: 0.28,
    },
    { test: /blast|ocr|easyocr|sqlite|forensic|audit/.test(q) && text.includes("blast"), score: 0.28 },
    { test: /zuban|tauri|rust|speech|stt|desktop/.test(q) && text.includes("zuban"), score: 0.28 },
    {
      test:
        /typed|handwritten|handwriting|synthetic|artifact|training/.test(q) &&
        text.includes("typed-to-handwritten"),
      score: 0.28,
    },
    { test: /hire|available|availability|contact|internship|freelance/.test(q) && text.includes("availability"), score: 0.22 },
    { test: /philosophy|discipline|mindset|principles/.test(q) && text.includes("discipline equals freedom"), score: 0.2 },
  ];

  return boosts.reduce((sum, b) => sum + (b.test ? b.score : 0), 0);
}

function detectAudience(query: string): KnowledgeDoc["audience"] {
  const q = query.toLowerCase();

  if (/hire|available|availability|rate|budget|client|contract|freelance|collaborat/.test(q)) {
    return "client";
  }

  if (/recruit|internship|experience|resume|cv|strength|skill|role/.test(q)) {
    return "recruiter";
  }

  if (/architecture|trade-?off|debug|why|how|pipeline|stack|decision/.test(q)) {
    return "peer";
  }

  return "all";
}

function audienceBoost(target: KnowledgeDoc["audience"], doc: KnowledgeDoc): number {
  if (target === "all") {
    return doc.audience === "all" ? 0.1 : 0;
  }

  if (doc.audience === "all") {
    return 0.08;
  }

  return doc.audience === target ? 0.18 : 0;
}

function getDefaultDoc(id: string): KnowledgeDoc | undefined {
  return IBRAHIM_KNOWLEDGE_DOCS.find((d) => d.id === id);
}

export function retrieveKnowledge(query: string, limit = 4): KnowledgeDoc[] {
  const queryTokens = tokenize(query);
  const queryTf = termFrequency(queryTokens);
  const targetAudience = detectAudience(query);

  const scored = IBRAHIM_KNOWLEDGE_DOCS.map((doc) => {
    const docTokens = tokenize(`${doc.title} ${doc.content}`);
    const docTf = termFrequency(docTokens);
    const score = cosineScore(queryTf, docTf) + keywordBoost(query, doc) + audienceBoost(targetAudience, doc);
    return { doc, score };
  })
    .sort((a, b) => b.score - a.score)
    .filter((entry) => entry.score > 0.03)
    .slice(0, limit)
    .map((entry) => entry.doc);

  const projectsIndex = getDefaultDoc("projects_index");
  if (projectsIndex && !scored.some((d) => d.id === "projects_index")) {
    scored.unshift(projectsIndex);
  }

  const unique = Array.from(new Map(scored.map((doc) => [doc.id, doc])).values()).slice(0, limit);

  if (unique.length === 0) {
    const fallback = [getDefaultDoc("bio"), getDefaultDoc("voice"), getDefaultDoc("boundaries")].filter(
      (doc): doc is KnowledgeDoc => !!doc
    );
    return fallback;
  }

  return unique;
}

export function buildKnowledgeContext(query: string): string {
  const docs = retrieveKnowledge(query, 4);
  const sections = docs.map((doc) => `### ${doc.title}\n${doc.content}`);
  return sections.join("\n\n");
}
