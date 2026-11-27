import { ImageResponse } from "next/og";
export const alt = "Franzet | Menos trabajo manual. Más negocio.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f2ed",
          color: "#19221d",
          padding: "60px 72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 26 }}>
          Franzet
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 78,
            lineHeight: 1.1,
            letterSpacing: "-3px",
          }}
        >
          <div style={{ display: "flex" }}>Menos trabajo manual.</div>
          <div style={{ display: "flex", color: "#38674e" }}>Más negocio.</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 25,
          }}
        >
          <span>Tecnología para pymes</span>
          <span>Mérida, Yucatán</span>
        </div>
      </div>
    ),
    size,
  );
}
