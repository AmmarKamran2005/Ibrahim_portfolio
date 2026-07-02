import { TerminalAction, TerminalSegment as Segment } from "@/types";
import { NEOFETCH_ART, NEOFETCH_COLORS, GIT_LOG, SKILLS_DATA } from "./data";

export type OutputLine = Segment[];

export interface CommandContext {
  sysInfo: {
    cores: number;
    memory: string;
    timezone: string;
    resolution: string;
    platform: string;
    browser: string;
  };
  history: string[];
  router: { push: (url: string) => void };
  setTheme: (theme: string) => void;
  dispatch: (action: TerminalAction | { type: "CLEAR" }) => void;
}

export type CommandHandler = (args: string[], context: CommandContext) => OutputLine[];

export const handlers: Record<string, CommandHandler> = {
  help: () => [
    [{ text: "Available commands", color: "var(--term-t1)" }],
    [{ text: "─────────────────────────────────────────────", color: "var(--term-t3)" }],
    [
      { text: "  whoami          ", color: "var(--term-acc)" },
      { text: "who is this person", color: "var(--term-t2)" },
    ],
    [
      { text: "  ls              ", color: "var(--term-acc)" },
      { text: "list sections", color: "var(--term-t2)" },
    ],
    [
      { text: "  ls projects/    ", color: "var(--term-acc)" },
      { text: "list all projects", color: "var(--term-t2)" },
    ],
    [
      { text: "  skills          ", color: "var(--term-acc)" },
      { text: "proficiency bars", color: "var(--term-t2)" },
    ],
    [
      { text: "  neofetch        ", color: "var(--term-acc)" },
      { text: "system info card", color: "var(--term-t2)" },
    ],
    [
      { text: "  git log         ", color: "var(--term-acc)" },
      { text: "recent commits", color: "var(--term-t2)" },
    ],
    [
      { text: "  cat README.md   ", color: "var(--term-acc)" },
      { text: "read the README", color: "var(--term-t2)" },
    ],
    [
      { text: "  cat contact.txt ", color: "var(--term-acc)" },
      { text: "contact details", color: "var(--term-t2)" },
    ],
    [
      { text: "  open <page>     ", color: "var(--term-acc)" },
      { text: "navigate to a page", color: "var(--term-t2)" },
    ],
    [
      { text: "                  ", color: "var(--term-acc)" },
      { text: "includes assistant", color: "var(--term-t3)" },
    ],
    [
      { text: "  theme <mode>    ", color: "var(--term-acc)" },
      { text: "dark | light | system", color: "var(--term-t2)" },
    ],
    [
      { text: "  matrix          ", color: "var(--term-acc)" },
      { text: "enter the matrix animation", color: "var(--term-t2)" },
    ],
    [
      { text: "  date            ", color: "var(--term-acc)" },
      { text: "current date/time", color: "var(--term-t2)" },
    ],
    [
      { text: "  history         ", color: "var(--term-acc)" },
      { text: "command history", color: "var(--term-t2)" },
    ],
    [
      { text: "  pwd             ", color: "var(--term-acc)" },
      { text: "print working dir", color: "var(--term-t2)" },
    ],
    [
      { text: "  clear           ", color: "var(--term-acc)" },
      { text: "clear the screen", color: "var(--term-t2)" },
    ],
    [{ text: "" }],
    [
      { text: "  Ctrl+L ", color: "var(--term-amber)" },
      { text: "clear · ", color: "var(--term-t3)" },
      { text: "Ctrl+C ", color: "var(--term-amber)" },
      { text: "cancel", color: "var(--term-t3)" },
    ],
    [
      { text: "  Ctrl+R ", color: "var(--term-amber)" },
      { text: "search · ", color: "var(--term-t3)" },
      { text: "Tab ", color: "var(--term-amber)" },
      { text: "autocomplete", color: "var(--term-t3)" },
    ],
  ],

  whoami: () => [
    [
      { text: "Ibrahim Salman", color: "var(--term-t1)" },
      { text: " — SE student & builder", color: "var(--term-t2)" },
    ],
    [{ text: "  UET Taxila · Semester 2 of 8 · Islamabad, PK", color: "var(--term-t3)" }],
    [{ text: "  Python · Next.js · TypeScript · RAG/LLM apps · Java · OCR", color: "var(--term-t2)" }],
    [{ text: "  Currently: open to internships & collaborations", color: "var(--term-green)" }],
  ],

  ls: (args) => {
    if (args[0] === "projects/") {
      return [
        [
          { text: "uet-gpt/  ", color: "var(--term-acc)" },
          { text: "nightshade/  ", color: "var(--term-acc)" },
          { text: "blast/  ", color: "var(--term-acc)" },
          { text: "dawn/  ", color: "var(--term-acc)" },
          { text: "capital/", color: "var(--term-acc)" },
        ],
        [{ text: "  Use `open <name>` to navigate to any project.", color: "var(--term-t3)" }],
      ];
    }
    return [
      [
        { text: "about/  ", color: "var(--term-acc)" },
        { text: "projects/  ", color: "var(--term-acc)" },
        { text: "contact/  ", color: "var(--term-acc)" },
        { text: "uses/  ", color: "var(--term-acc)" },
        { text: "README.md  ", color: "var(--term-t2)" },
      ],
    ];
  },

  "git log": () =>
    GIT_LOG.map((c) => [
      { text: c.hash, color: "var(--term-amber)" },
      { text: c.msg, color: "var(--term-t2)" },
    ]),

  "git log --oneline -5": () =>
    GIT_LOG.map((c) => [
      { text: c.hash, color: "var(--term-amber)" },
      { text: c.msg, color: "var(--term-t2)" },
    ]),

  "cat readme.md": () => [
    [{ text: "# Ibrahim Salman", color: "var(--term-t1)" }],
    [{ text: "" }],
    [{ text: "SE student at UET Taxila. I build AI tools and", color: "var(--term-t2)" }],
    [{ text: "automation that do real work: RAG chatbots, OCR", color: "var(--term-t2)" }],
    [{ text: "pipelines, and full-stack web apps.", color: "var(--term-t2)" }],
    [{ text: "" }],
    [
      { text: "→ ", color: "var(--term-acc)" },
      { text: "github.com/devhms", color: "var(--term-t2)" },
    ],
    [
      { text: "→ ", color: "var(--term-acc)" },
      { text: "ibrahim.pk848@gmail.com", color: "var(--term-t2)" },
    ],
  ],

  "cat contact.txt": () => [
    [{ text: "Contact", color: "var(--term-t1)" }],
    [{ text: "────────────────────────────────────", color: "var(--term-t3)" }],
    [
      { text: "  email:    ", color: "var(--term-t3)" },
      { text: "ibrahim.pk848@gmail.com", color: "var(--term-acc)" },
    ],
    [
      { text: "  github:   ", color: "var(--term-t3)" },
      { text: "github.com/devhms", color: "var(--term-acc)" },
    ],
    [
      { text: "  location: ", color: "var(--term-t3)" },
      { text: "Islamabad, PK · UTC+5", color: "var(--term-t2)" },
    ],
  ],

  pwd: () => [[{ text: "/home/ibrahim/portfolio", color: "var(--term-t2)" }]],

  date: () => [[{ text: new Date().toString(), color: "var(--term-t2)" }]],

  history: (_, { history }) => {
    if (history.length === 0) return [[{ text: "No history yet.", color: "var(--term-t3)" }]];
    return history.slice(0, 20).map((h, i) => [
      { text: `  ${String(i + 1).padStart(3, " ")}  `, color: "var(--term-t3)" },
      { text: h, color: "var(--term-t2)" },
    ]);
  },

  neofetch: (_, { sysInfo }) => [
    ...NEOFETCH_ART.map((line, i) => [{ text: line, color: NEOFETCH_COLORS[i] }] as Segment[]),
    [{ text: "" }],
    [
      { text: "  user@", color: "var(--term-t3)" },
      { text: "devhms", color: "var(--term-acc)" },
    ],
    [{ text: "  ─────────────────────────────────────", color: "var(--term-t3)" }],
    [
      { text: "  name:       ", color: "var(--term-t3)" },
      { text: "Ibrahim Salman", color: "var(--term-t1)" },
    ],
    [
      { text: "  handle:     ", color: "var(--term-t3)" },
      { text: "@devhms", color: "var(--term-acc)" },
    ],
    [
      { text: "  uni:        ", color: "var(--term-t3)" },
      { text: "UET Taxila · Semester 2 of 8", color: "var(--term-t2)" },
    ],
    [
      { text: "  location:   ", color: "var(--term-t3)" },
      { text: "Islamabad, PK · UTC+5", color: "var(--term-t2)" },
    ],
    [
      { text: "  status:     ", color: "var(--term-t3)" },
      { text: "● open-to-work", color: "var(--term-green)" },
    ],
    [
      { text: "  stack:      ", color: "var(--term-t3)" },
      { text: "Python · Next.js · TS · RAG · OCR", color: "var(--term-t2)" },
    ],
    [
      { text: "  cpu:        ", color: "var(--term-t3)" },
      { text: sysInfo.cores ? `${sysInfo.cores} cores` : "unknown", color: "var(--term-t2)" },
    ],
    [
      { text: "  memory:     ", color: "var(--term-t3)" },
      { text: sysInfo.memory, color: "var(--term-t2)" },
    ],
    [
      { text: "  resolution: ", color: "var(--term-t3)" },
      { text: sysInfo.resolution, color: "var(--term-t2)" },
    ],
    [
      { text: "  timezone:   ", color: "var(--term-t3)" },
      { text: sysInfo.timezone, color: "var(--term-t2)" },
    ],
    [
      { text: "  os:         ", color: "var(--term-t3)" },
      { text: sysInfo.platform, color: "var(--term-t2)" },
    ],
    [
      { text: "  browser:    ", color: "var(--term-t3)" },
      { text: sysInfo.browser, color: "var(--term-t2)" },
    ],
    [{ text: "" }],
    [
      { text: "  " },
      { text: "██", color: "#ff5f57" },
      { text: "██", color: "#febc2e" },
      { text: "██", color: "#28c840" },
      { text: "██", color: "var(--term-acc)" },
      { text: "██", color: "var(--term-green)" },
      { text: "██", color: "var(--term-amber)" },
      { text: "██", color: "var(--term-t2)" },
      { text: "██", color: "var(--term-t1)" },
    ],
  ],

  skills: () => [
    [{ text: "Skills", color: "var(--term-t1)" }],
    [{ text: "────────────────────────────────────────────", color: "var(--term-t3)" }],
    ...SKILLS_DATA.map(({ name, pct }) => {
      const filled = Math.round(pct / 5);
      const bar = "█".repeat(filled) + "░".repeat(20 - filled);
      return [
        { text: `  ${name.padEnd(12)}`, color: "var(--term-t3)" },
        { text: bar, color: "var(--term-acc)" },
        { text: ` ${pct}%`, color: "var(--term-t2)" },
      ];
    }),
  ],

  theme: (args, { setTheme }) => {
    const mode = args[0] as "dark" | "light" | "system";
    if (["dark", "light", "system"].includes(mode)) {
      setTheme(mode);
      return [
        [
          { text: "theme set to: ", color: "var(--term-t3)" },
          { text: mode, color: "var(--term-acc)" },
        ],
      ];
    }
    return [
      [
        { text: "usage: ", color: "var(--term-t3)" },
        { text: "theme dark|light|system", color: "var(--term-t2)" },
      ],
    ];
  },

  open: (args, { router }) => {
    const target = args[0];
    const routes: Record<string, string> = {
      "uet-gpt": "/projects/uet-gpt",
      uetgpt: "/projects/uet-gpt",
      nightshade: "/projects/nightshade",
      blast: "/projects/blast",
      dawn: "/projects/dawn",
      capital: "/projects/capital",
      projects: "/projects",
      about: "/about",
      contact: "/contact",
      uses: "/uses",
      assistant: "/assistant",
      home: "/",
    };
    if (routes[target]) {
      setTimeout(() => router.push(routes[target]), 600);
      return [
        [
          { text: "→ navigating to ", color: "var(--term-t3)" },
          { text: routes[target], color: "var(--term-acc)" },
        ],
      ];
    }
    return [
      [
        {
          text: `open: unknown page '${target}'. Try: uet-gpt nightshade blast dawn capital about contact uses assistant`,
          color: "var(--term-red)",
        },
      ],
    ];
  },

  clear: (_, { dispatch }) => {
    dispatch({ type: "CLEAR" });
    return [];
  },

  sudo: () => [
    [{ text: "ibrahim is not in the sudoers file.", color: "var(--term-red)" }],
    [
      {
        text: "This incident will not be reported.",
        color: "var(--term-t3)",
      },
    ],
  ],
};
