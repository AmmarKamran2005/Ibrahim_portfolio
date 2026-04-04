import type { ProjectStatus } from "@/types";

interface BadgeProps {
  status: ProjectStatus;
}

export default function Badge({ status }: BadgeProps) {
  const isAmber = status === "IN PROGRESS" || status === "BETA";

  const cls =
    status === "LIVE" ? "badge badge-live" : isAmber ? "badge badge-wip" : "badge badge-complete";

  const dot = status === "LIVE" ? "var(--green)" : isAmber ? "var(--amber)" : "var(--t3)";

  return (
    <span className={cls}>
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: dot,
          display: "inline-block",
          flexShrink: 0,
        }}
      />
      {status}
    </span>
  );
}
