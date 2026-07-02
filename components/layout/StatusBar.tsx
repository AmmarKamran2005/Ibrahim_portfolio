"use client";

import { useEffect, useState } from "react";

function getPKTTime() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Karachi",
  });
}

export default function StatusBar() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    setTime(getPKTTime());
    const id = setInterval(() => setTime(getPKTTime()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="status-bar" role="status" aria-label="Editor status bar">
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <span>⎇ main</span>
        <span>✓ 0 errors</span>
        <span>TypeScript · strict</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <span>PKT {time}</span>
      </div>
    </div>
  );
}
