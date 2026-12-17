import { ImageResponse } from "next/og";
export function GET(request: Request) {
  const title =
    new URL(request.url).searchParams.get("page")?.slice(0, 80) ||
    "Proof-first hiring";
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#F6F3EC",
        color: "#111110",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", fontSize: 48 }}>iNGEN</div>
      <div style={{ display: "flex", fontSize: 80, letterSpacing: -3 }}>
        {title}
      </div>
      <div style={{ display: "flex", background: "#E2683C", height: 10 }} />
    </div>,
    { width: 1200, height: 630 },
  );
}
