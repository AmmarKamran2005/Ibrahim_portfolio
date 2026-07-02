import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ibrahim Salman — AI tools & automation that do real work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#151412",
          color: "#f0ece4",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: "-200px",
            right: "-100px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(232,160,32,0.25) 0%, rgba(232,160,32,0) 65%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "26px",
            color: "#a09488",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#6abf69",
            }}
          />
          Open to internships &amp; freelance work
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: "76px",
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "-2px",
            maxWidth: "1000px",
          }}
        >
          {"I build AI tools and automation that do real work.".split(" ").map((word, i) => (
            <span
              key={i}
              style={{
                display: "flex",
                marginRight: "18px",
                color: word === "AI" || word === "automation" ? "#e8a020" : "#f0ece4",
              }}
            >
              {word}
            </span>
          ))}
        </div>
        <div
          style={{
            marginTop: "40px",
            fontSize: "30px",
            color: "#a09488",
            display: "flex",
          }}
        >
          Ibrahim Salman · SE student at UET Taxila · github.com/devhms
        </div>
      </div>
    ),
    size
  );
}
