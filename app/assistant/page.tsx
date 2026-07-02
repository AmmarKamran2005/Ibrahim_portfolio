"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { AI_CONFIG } from "@/ai/config";

type BannerState = "none" | "rate_limit" | "daily_limit" | "groq_down";

const FALLBACK_LINES: Record<BannerState, string> = {
  none: "",
  rate_limit: "The AI is briefly rate-limited. Please wait a moment and try again.",
  daily_limit: `Today's free quota is used up. ${AI_CONFIG.fallbackResponse}`,
  groq_down: `Chat backend needs attention. ${AI_CONFIG.fallbackResponse}`,
};

const SUGGESTED_QUESTIONS = [
  "What is UET GPT and how does it work?",
  "What's your strongest project?",
  "Are you available for internships?",
];

function getMessageText(parts: { type: string; text?: string }[] | undefined): string {
  if (!parts) {
    return "";
  }

  return parts
    .filter((part) => part.type === "text" && typeof part.text === "string")
    .map((part) => part.text as string)
    .join("\n");
}

function getLegacyContent(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export default function AssistantPage() {
  const [input, setInput] = useState("");
  const [banner, setBanner] = useState<BannerState>("none");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, stop, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (err) => {
      const msg = err.message ?? "";
      if (msg.includes("DAILY_LIMIT")) {
        setBanner("daily_limit");
      } else if (msg.includes("RATE_LIMIT") || msg.includes("429")) {
        setBanner("rate_limit");
      } else {
        setBanner("groq_down");
      }
    },
  });

  const isStreaming = status === "streaming" || status === "submitted";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isStreaming]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) {
      return;
    }

    el.style.height = "38px";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [input]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isStreaming) {
      return;
    }

    setInput("");
    void sendMessage({ text });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    if (banner !== "none") {
      setBanner("none");
    }
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-9.5rem)] bg-bg2 border border-b1 rounded-xl overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-b1 bg-bg3 shrink-0">
        <div className="w-8 h-8 rounded-full bg-acc text-bg flex items-center justify-center text-xs font-bold shrink-0">
          IS
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-t1 font-semibold">Ibrahim GPT</p>
          <p className="text-[10px] text-t3 mt-0.5">AI-powered portfolio guide</p>
        </div>
        {isStreaming && (
          <button
            onClick={stop}
            className="text-[10px] text-t2 border border-b1 px-2 py-1 rounded hover:text-t1 transition-colors"
            aria-label="Stop generating"
          >
            stop
          </button>
        )}
        <div
          className={`w-2 h-2 rounded-full shrink-0 ${
            isStreaming ? "bg-amber animate-pulse" : banner !== "none" ? "bg-red" : "bg-green"
          }`}
          aria-hidden="true"
        />
      </div>

      {banner !== "none" && (
        <div role="alert" className="px-5 py-2 bg-red/10 border-b border-red/30 text-xs text-red">
          {FALLBACK_LINES[banner]}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4" role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-center px-4">
            <p className="text-t1 text-base md:text-sm">Salam. I&apos;m Ibrahim GPT.</p>
            <p className="text-t3 text-sm md:text-xs max-w-[280px] md:max-w-xs leading-relaxed">
              Ask about my projects, stack, or availability.
            </p>
            <div className="flex flex-col gap-2 mt-3 w-full max-w-[320px]">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    if (!isStreaming) void sendMessage({ text: q });
                  }}
                  className="text-xs text-t2 border border-b1 rounded-md px-3 py-2 hover:border-acc/50 hover:text-t1 transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col gap-1 max-w-[90%] md:max-w-[88%] ${msg.role === "user" ? "ml-auto items-end" : "items-start"}`}
          >
            <span className="text-[10px] md:text-[10px] text-t3 px-1" aria-hidden="true">
              {msg.role === "user" ? "you" : "ibrahim (ai)"}
            </span>
            <div
              className={`px-3 py-2 text-base md:text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-acc/10 text-t1 rounded-md rounded-br-sm border border-acc/25"
                  : "bg-bg3 text-t1 border-l-2 border-acc rounded-r-md"
              }`}
              style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
            >
              {getMessageText(msg.parts as { type: string; text?: string }[]) ||
                getLegacyContent((msg as { content?: unknown }).content)}
            </div>
          </div>
        ))}

        {isStreaming && (
          <div className="flex flex-col items-start gap-1">
            <span className="text-[10px] text-t3 px-1" aria-hidden="true">
              ibrahim (ai)
            </span>
            <div className="bg-bg3 border-l-2 border-acc px-3 py-2 rounded-r-md text-acc text-sm tracking-widest">
              ...
            </div>
          </div>
        )}

        {error && (
          <div className="text-xs text-red bg-red/10 border border-red/30 rounded-md px-3 py-2">
            Temporary chat error. Please retry.
          </div>
        )}

        <div ref={messagesEndRef} aria-hidden="true" />
      </div>

      <div className="px-4 py-3 border-t border-b1 bg-bg3 flex items-end gap-3 shrink-0">
        <label htmlFor="assistant-input" className="sr-only">
          Message Ibrahim GPT
        </label>
        <textarea
          ref={textareaRef}
          id="assistant-input"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask Ibrahim anything... (Shift+Enter for new line)"
          disabled={isStreaming}
          rows={1}
          inputMode="text"
          autoCapitalize="sentences"
          autoComplete="off"
          style={{ height: "44px", maxHeight: "140px", overflowY: "auto" }}
          className="flex-1 bg-transparent text-t1 text-base md:text-sm placeholder-t3 outline-none resize-none border border-b1 rounded-md px-3 py-2 focus:border-acc/50 transition-colors disabled:opacity-40 touch-manipulation"
          aria-label="Type your message"
        />
        <button
          onClick={handleSend}
          disabled={isStreaming || !input.trim()}
          className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-md bg-acc text-bg flex items-center justify-center disabled:opacity-30 active:opacity-80 transition-all shrink-0 self-end touch-manipulation"
          aria-label="Send message"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M14 2L2 7l5 1.5L8.5 14 14 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

    </div>
  );
}
