import { ImageResponse } from "next/og";

export const alt = "Bitots HIMS — hospital management software for OPD, IPD, billing, lab and pharmacy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#01002A";
const YELLOW = "#FFD900";

export default function Image() {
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
          background: INK,
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1 }}>B</div>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: YELLOW, marginBottom: 6 }} />
          <div style={{ marginLeft: 22, fontSize: 34, fontWeight: 600, color: "#D5D5E6", marginBottom: 4 }}>Bitots HIMS</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 940 }}>
            OPD, IPD, billing, lab and pharmacy — run as one system.
          </div>
          <div style={{ display: "flex", marginTop: 28, width: 64, height: 6, background: YELLOW }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#B1B0CF" }}>
          <div style={{ display: "flex" }}>ABDM M1–M3 · PM-JAY · NHCX · GST</div>
          <div style={{ display: "flex" }}>Mumbai · Noida · Bihar</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
