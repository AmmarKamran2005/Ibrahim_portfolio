export interface Developer {
  name: string;
  handle: string;
  location: string;
  university: string;
  semester: number;
  stack: string[];
  philosophy: string;
  contact: {
    email: string;
    status: "open-to-work";
  };
}

export type ProjectStatus =
  | "LIVE"
  | "RELEASED"
  | "IN PROGRESS"
  | "COMPLETE"
  | "BETA"
  | "COURSEWORK";

export interface Project {
  id: string;
  title: string;
  fullTitle?: string;
  /** What the project is, in words anyone understands. Shown next to the name. */
  plainTitle?: string;
  status: ProjectStatus;
  stack: string[];
  tagline: string;
  href: string;
  liveUrl?: string;
  repoUrl?: string;
}

export type TerminalSegment = { text: string; color?: string };

export interface TerminalLine {
  id: string;
  type: "output" | "input" | "error" | "welcome";
  segments: TerminalSegment[];
}

export interface TerminalState {
  lines: TerminalLine[];
  history: string[];
}

export type TerminalAction =
  | { type: "PUSH"; line: TerminalLine }
  | { type: "PUSH_MANY"; lines: TerminalLine[] }
  | { type: "CLEAR" }
  | { type: "LOAD_HISTORY"; history: string[] }
  | { type: "ADD_HISTORY"; cmd: string };
