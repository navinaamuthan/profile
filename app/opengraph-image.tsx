import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Navina Ganapathy Amuthan | AI Product Manager, Dublin. I ship AI people can trust.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0B1622",
          color: "#F4F1EA",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#8EA3B5" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#2F9E6A" }} />
          Navina Ganapathy Amuthan · AI Product Manager · Dublin
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, lineHeight: 1, letterSpacing: -4, fontWeight: 600 }}>
          <div>I ship AI people</div>
          <div style={{ display: "flex" }}>
            can&nbsp;<span style={{ color: "#E8A33D" }}>trust.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 24, color: "rgba(244,241,234,0.75)" }}>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.5 }}>
            <div>4 production AI systems · 10,000+ users · 3 Fortune 500 clients</div>
            <div>Trinity College Dublin MSc, Distinction</div>
          </div>
          <div style={{ fontSize: 20, color: "#0B1622", background: "#E8A33D", padding: "14px 28px", borderRadius: 999, fontWeight: 700 }}>
            Available now · No sponsorship needed
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
