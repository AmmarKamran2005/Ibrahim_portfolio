import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "uet-gpt",
    title: "UET GPT",
    plainTitle: "AI assistant for university students",
    status: "LIVE",
    stack: ["Next.js", "TypeScript", "Convex", "RAG", "Vercel AI SDK", "Clerk"],
    tagline:
      "A ChatGPT-style assistant that answers UET students' questions — admissions, fees, courses — using real university data instead of guessing.",
    href: "/projects/uet-gpt",
    liveUrl: "https://uet-gpt.vercel.app",
    repoUrl: "https://github.com/devhms/uet_gpt",
  },
  {
    id: "nightshade",
    title: "Nightshade",
    plainTitle: "Protects source code from AI scraping",
    status: "RELEASED",
    stack: ["Java 21", "Maven", "AST", "GitHub Actions", "JUnit 5"],
    tagline:
      "A tool that subtly rewrites your code so it still runs perfectly for humans and compilers — but becomes useless as AI training data.",
    href: "/projects/nightshade",
    repoUrl: "https://github.com/devhms/nightshade",
  },
  {
    id: "blast",
    title: "B.L.A.S.T.",
    fullTitle: "B.L.A.S.T. OCR Engine",
    plainTitle: "Reads text out of documents (OCR)",
    status: "LIVE",
    stack: ["Python", "EasyOCR", "Streamlit", "SQLite"],
    tagline:
      "Drop in a PDF, PowerPoint, or image and it extracts the text into clean Markdown/Word files — reliably, even on messy scans.",
    href: "/projects/blast",
    liveUrl: "https://e92sgmxdkwsrrqvfyujcsn.streamlit.app/",
    repoUrl: "https://github.com/devhms/OCR",
  },
  {
    id: "dawn",
    title: "Dawn Scraper",
    plainTitle: "News articles as clean, structured data",
    status: "COMPLETE",
    stack: ["Python", "BeautifulSoup4", "requests", "JSON"],
    tagline:
      "Collects Dawn News articles into clean, structured data files — ready for machine-learning projects with zero cleanup needed.",
    href: "/projects/dawn",
  },
  {
    id: "capital",
    title: "Capital Suite",
    plainTitle: "Banking simulation (Java coursework)",
    status: "COURSEWORK",
    stack: ["Java", "OOP", "Command Pattern", "Serialization"],
    tagline:
      "A banking simulation I built to practice software design: account hierarchies, undoable transactions, and saved state.",
    href: "/projects/capital",
  },
];

export const uetGptCode = `// convex/agent.ts (simplified) — RAG answer flow
// question -> embed -> retrieve university docs -> grounded answer

import { components } from "./_generated/api";
import { Agent } from "@convex-dev/agent";
import { rag } from "./rag";

export const uetAgent = new Agent(components.agent, {
  name: "UET GPT",
  instructions:
    "Answer using ONLY the retrieved university context. " +
    "If the context does not cover it, say so and point to the source page.",
});

export async function answer(ctx: ActionCtx, question: string) {
  // 1. Retrieve the most relevant chunks of crawled university content
  const context = await rag.search(ctx, {
    namespace: "uet",
    query: question,
    limit: 8,
  });

  // 2. Route to the best available model (Groq -> Gemini -> Cerebras)
  const model = pickProvider({ preferFast: true });

  // 3. Stream a grounded answer with sources attached
  return uetAgent.streamText(ctx, {
    model,
    prompt: question,
    context: context.entries,
  });
}`;

export const nightshadeCode = `// PoisonPipeline.java (simplified) — semantics-preserving obfuscation
// Code stays identical for compilers; becomes noise as training data.

public final class PoisonPipeline {

    private final List<Strategy> strategies = List.of(
        new IdentifierScrambler(),     // rename vars to misleading names
        new DeadCodeInjector(),        // unreachable-but-plausible branches
        new CommentPoisoner(),         // misleading doc comments
        new StringEncoder(),           // encode literals, decode at runtime
        new ControlFlowFlattener(),    // same logic, scrambled shape
        new StegoWatermarker()         // provable ownership watermark
    );

    public Source poison(Source input, double entropyBudget) {
        var ast = Lexer.parse(input);          // language-aware AST
        var weighted = EntropyRanker.rank(strategies, entropyBudget);

        for (Strategy s : weighted) {
            ast = s.apply(ast);
            Verifier.assertSemanticsPreserved(input, ast); // must still compile + behave
        }
        return ast.render();
    }
}`;

export const blastCode = `# blast_ocr/main.py (simplified)
# Navigator layer routes source type -> extraction pipeline

from pathlib import Path
from blast_ocr.pipeline import run_pipeline

SUPPORTED = {".pdf", ".pptx", ".png", ".jpg", ".jpeg", ".bmp"}

def process(source: str, out_dir: str | None = None) -> dict:
    path = Path(source)
    if not path.exists():
        raise FileNotFoundError(f"Input not found: {path}")

    if path.suffix.lower() not in SUPPORTED:
        raise ValueError(f"Unsupported format: {path.suffix}")

    return run_pipeline(path=path, out_dir=out_dir)

if __name__ == "__main__":
    result = process("sample.pdf", out_dir="./outputs")
    print(result["status"], result["artifacts"])`;

export const dawnCode = `# dawn_scraper.py — Dawn News → structured JSON
# Zero post-processing needed for NLP pipelines

from dataclasses import dataclass, asdict
from bs4 import BeautifulSoup
import requests, json, re
from datetime import datetime

@dataclass
class Article:
    title: str
    body: str
    author: str
    date: str
    category: str
    url: str
    word_count: int

BASE_URL = "https://www.dawn.com"

def scrape_article(url: str) -> Article:
    soup = BeautifulSoup(requests.get(url, timeout=10).text, "html.parser")

    title  = soup.select_one("h1.story__title").text.strip()
    author = (soup.select_one(".story__byline a") or
              soup.select_one(".story__author")).text.strip()
    date   = soup.select_one("time")["datetime"]
    cat    = soup.select_one(".story__category").text.strip()
    paras  = soup.select("div.story__content p")
    body   = " ".join(p.text.strip() for p in paras)

    return Article(
        title=title, body=body, author=author,
        date=date, category=cat, url=url,
        word_count=len(body.split())
    )

def scrape_section(section: str, limit: int = 20) -> list[Article]:
    index = BeautifulSoup(
        requests.get(f"{BASE_URL}/{section}/", timeout=10).text, "html.parser"
    )
    links = [
        a["href"] for a in index.select("article.story a.story__link")
        if a.get("href", "").startswith("https")
    ][:limit]
    return [scrape_article(url) for url in links]

if __name__ == "__main__":
    articles = scrape_section("pakistan", limit=20)
    with open("dawn_pakistan.json", "w", encoding="utf-8") as f:
        json.dump([asdict(a) for a in articles], f, ensure_ascii=False, indent=2)
    print(f"✓ Scraped {len(articles)} articles")`;

export const capitalCode = `// BankingSystem.java — Capital Suite
// OOP patterns: Inheritance, Command, Encapsulation, Serialization

import java.io.*;
import java.util.*;

// ── Account hierarchy (Inheritance) ──────────────────────────────
abstract class Account implements Serializable {
    private final String id;
    private final String holder;
    protected double balance;

    Account(String id, String holder, double initial) {
        this.id = id; this.holder = holder; this.balance = initial;
    }

    abstract double interestRate();

    void applyInterest() { balance += balance * interestRate(); }

    String getId()     { return id; }
    String getHolder() { return holder; }
    double getBalance(){ return balance; }

    @Override public String toString() {
        return String.format("[%s] %s — $%.2f", id, holder, balance);
    }
}

class SavingsAccount extends Account {
    SavingsAccount(String id, String holder, double b) { super(id, holder, b); }
    @Override public double interestRate() { return 0.04; }
}

class CurrentAccount extends Account {
    CurrentAccount(String id, String holder, double b) { super(id, holder, b); }
    @Override public double interestRate() { return 0.01; }
}

// ── Command pattern (Transactions) ────────────────────────────────
interface Command { void execute(); void undo(); }

record DepositCmd(Account acc, double amt) implements Command {
    public void execute() { acc.balance += amt; }
    public void undo()    { acc.balance -= amt; }
}

record WithdrawCmd(Account acc, double amt) implements Command {
    public void execute() {
        if (acc.balance < amt) throw new IllegalStateException("Insufficient funds");
        acc.balance -= amt;
    }
    public void undo() { acc.balance += amt; }
}

// ── Bank (Encapsulation + Persistence) ────────────────────────────
class Bank {
    private final Map<String, Account> accounts = new LinkedHashMap<>();
    private final Deque<Command> history = new ArrayDeque<>();
    private static final String FILE = "bank.dat";

    void addAccount(Account a) { accounts.put(a.getId(), a); }

    void run(Command cmd) {
        cmd.execute();
        history.push(cmd);
    }

    void undoLast() {
        if (!history.isEmpty()) history.pop().undo();
    }

    @SuppressWarnings("unchecked")
    void load() throws IOException, ClassNotFoundException {
        try (var ois = new ObjectInputStream(new FileInputStream(FILE))) {
            accounts.putAll((Map<String, Account>) ois.readObject());
        }
    }

    void save() throws IOException {
        try (var oos = new ObjectOutputStream(new FileOutputStream(FILE))) {
            oos.writeObject(accounts);
        }
    }

    void printAll() { accounts.values().forEach(System.out::println); }
}`;
