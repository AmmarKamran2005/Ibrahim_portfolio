export interface Developer {
  name: string;
  handle: string;
  location: string;
  university: string;
  semester: number;
  stack: string[];
  values: {
    philosophy: string;
    approach: string;
  };
  contact: {
    email: string;
    status: "open-to-work";
  };
}

export type ProjectStatus = "LIVE" | "IN PROGRESS" | "COMPLETE" | "BETA" | "COURSEWORK";

export interface Project {
  id: string;
  title: string;
  fullTitle?: string;
  status: ProjectStatus;
  stack: string[];
  tagline: string;
  href: string;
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
  historyIdx: number;
}

export type TerminalAction =
  | { type: "PUSH"; line: TerminalLine }
  | { type: "PUSH_MANY"; lines: TerminalLine[] }
  | { type: "CLEAR" }
  | { type: "LOAD_HISTORY"; history: string[] }
  | { type: "ADD_HISTORY"; cmd: string }
  | { type: "SET_HIST_IDX"; idx: number };
