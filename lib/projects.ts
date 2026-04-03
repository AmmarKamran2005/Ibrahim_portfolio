import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "blast",
    title: "B.L.A.S.T.",
    fullTitle: "B.L.A.S.T. OCR Engine",
    status: "LIVE",
    stack: ["Python", "EasyOCR", "Poppler", "Streamlit", "SQLite", "ThreadPoolExecutor"],
    tagline: "Deterministic OCR pipeline for PDF, PPTX, and images with CLI + Streamlit UI",
    href: "/projects/blast",
  },
  {
    id: "dawn",
    title: "Dawn Scraper",
    status: "LIVE",
    stack: ["Python", "BeautifulSoup4", "requests", "dataclasses", "JSON"],
    tagline: "NLP-ready Dawn News articles as structured JSON — no post-processing needed",
    href: "/projects/dawn",
  },
  {
    id: "zuban",
    title: "Zuban",
    fullTitle: "Zuban (Handy-based Offline STT)",
    status: "IN PROGRESS",
    stack: ["Tauri", "Rust", "React", "TypeScript", "Whisper", "Parakeet"],
    tagline: "Cross-platform offline speech-to-text with local models and privacy-first defaults",
    href: "/projects/zuban",
  },
  {
    id: "capital",
    title: "Capital Suite",
    status: "COMPLETE",
    stack: ["Java", "OOP", "Inheritance", "Command Pattern", "Serialization"],
    tagline: "Banking simulation showcasing OOP patterns: inheritance, command, encapsulation",
    href: "/projects/capital",
  },
];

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

export const zubanCode = `// src-tauri style pseudocode: local transcription path
// audio chunks -> VAD -> model inference -> text injection

type ModelEngine = "whisper" | "parakeet_v3";

interface TranscribeInput {
  pcm16: Int16Array;
  sampleRate: number;
  engine: ModelEngine;
}

export async function transcribe(input: TranscribeInput): Promise<string> {
  const voiceOnly = applyVad(input.pcm16, input.sampleRate);
  if (voiceOnly.length === 0) return "";

  if (input.engine === "parakeet_v3") {
    return runParakeet(voiceOnly, input.sampleRate);
  }

  return runWhisper(voiceOnly, input.sampleRate);
}

function applyVad(audio: Int16Array, sr: number): Int16Array {
  // Placeholder: Silero-style VAD trim window
  return audio;
}`;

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
