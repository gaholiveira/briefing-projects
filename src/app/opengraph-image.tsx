import { ImageResponse } from "next/og";

export const alt =
  "Briefing E-commerce — roteiro de escopo para projetos de loja virtual.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background:
            "linear-gradient(145deg, #0f172a 0%, #1e3a5f 48%, #0f172a 100%)",
          color: "#f8fafc",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            opacity: 0.88,
          }}
        >
          Briefing estruturado
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        >
          E-commerce
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 30,
            fontWeight: 400,
            lineHeight: 1.35,
            opacity: 0.92,
            maxWidth: 880,
          }}
        >
          Escopo operacional e requisitos de projeto reunidos num único
          formulário.
        </div>
        <div
          style={{
            marginTop: 48,
            width: 120,
            height: 4,
            borderRadius: 2,
            background: "linear-gradient(90deg, #38bdf8, #818cf8)",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
