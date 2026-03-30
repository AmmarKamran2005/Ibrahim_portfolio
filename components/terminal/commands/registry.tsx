import dynamic from "next/dynamic";
import { TerminalState, TerminalAction } from "@/types";

export type CommandComponentProps = {
  state: TerminalState;
  dispatch: React.Dispatch<TerminalAction>;
  onComplete?: () => void;
};

export const commandRegistry: Record<string, React.ComponentType<CommandComponentProps>> = {
  matrix: dynamic(() => import("./MatrixAnimation"), {
    ssr: false,
    loading: () => <div className="text-emerald-500/50">Initializing Matrix...</div>,
  }),
};
