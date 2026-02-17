import { useCallback, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import VideoChapter from "../components/VideoChapter";

export default function RdTemplate() {
  const [activeIndex, setActiveIndex] = useState(0);

  const chapters = useMemo(() => {
    return [
      {
        title: "DATA CAPTURE",
        videoSrc: "/resources/rd/v01.mp4",
        poster: "/resources/rd/v01_poster.jpg",
        overlays: [
          { id: "cap_tag", start: 0.05, end: 0.28, type: "tag", payload: { text: "DATA CAPTURE" } },

          // Mid-story: panel KPI (izq abajo)
          {
            id: "cap_kpis_mid",
            start: 0.38,
            end: 0.78,
            type: "kpis",
            payload: {
              title: "CAPTURE — KPIs",
              items: [
                { label: "Substations scanned", value: "12" },
                { label: "Capture time / site", value: "35 min" },
                { label: "Data completeness", value: "92%" },
              ],
            },
          },

          // Chip (der abajo)
          {
            id: "cap_chip_1",
            start: 0.46,
            end: 0.82,
            type: "chip",
            payload: { label: "Georeference error", value: "± 2.1 cm", corner: "br" },
          },

          // Insight card (izq arriba)
          {
            id: "cap_card_1",
            start: 0.52,
            end: 0.88,
            type: "card",
            payload: {
              title: "Insight",
              body: "Field capture standardized for CFE substations: repeatable, fast, and audit-ready for digital twin baselines.",
              corner: "tl",
            },
          },
        ],
      },
      {
        title: "DATA PROCESSING",
        videoSrc: "/resources/rd/v02.mp4",
        poster: "/resources/rd/v02_poster.jpg",
        overlays: [
          { id: "proc_tag", start: 0.05, end: 0.28, type: "tag", payload: { text: "DATA PROCESSING" } },

          // Mid-story: panel KPI (izq abajo)
          {
            id: "proc_kpis_mid",
            start: 0.38,
            end: 0.78,
            type: "kpis",
            payload: {
              title: "PROCESS — KPIs",
              items: [
                { label: "Auto-classified assets", value: "86%" },
                { label: "QC pass rate", value: "97%" },
                { label: "Processing time", value: "18 min" },
              ],
            },
          },

          // Chip (izq abajo)
          {
            id: "proc_chip_1",
            start: 0.46,
            end: 0.82,
            type: "chip",
            payload: { label: "Manual review", value: "14%", corner: "bl" },
          },

          // Insight card (der arriba)
          {
            id: "proc_card_1",
            start: 0.52,
            end: 0.88,
            type: "card",
            payload: {
              title: "Insight",
              body: "A single processing pipeline enforces naming, QC, and metadata standards—reducing rework and accelerating downstream 3D modeling.",
              corner: "tr",
            },
          },
        ],
      },
      {
        title: "3DTISE DATA",
        videoSrc: "/resources/rd/v03.mp4",
        poster: "/resources/rd/v03_poster.jpg",
        overlays: [
          { id: "td_tag", start: 0.05, end: 0.28, type: "tag", payload: { text: "3DTISE DATA" } },

          // Mid-story: panel KPI (izq abajo)
          {
            id: "td_kpis_mid",
            start: 0.38,
            end: 0.78,
            type: "kpis",
            payload: {
              title: "3DTISE — KPIs",
              items: [
                { label: "Model fidelity", value: "High" },
                { label: "Assets linked", value: "248" },
                { label: "Handover package", value: "Ready" },
              ],
            },
          },

          // Chip (der abajo)
          {
            id: "td_chip_1",
            start: 0.46,
            end: 0.82,
            type: "chip",
            payload: { label: "LOD target", value: "300", corner: "br" },
          },

          // Insight card (izq arriba)
          {
            id: "td_card_1",
            start: 0.52,
            end: 0.88,
            type: "card",
            payload: {
              title: "Insight",
              body: "3DTISE consolidates video, metadata, and asset IDs into a navigable twin—supporting operations, audits, and future expansions.",
              corner: "tl",
            },
          },
        ],
      },
    ];
  }, []);

  const onJump = useCallback((idx: number) => {
    const y = idx * window.innerHeight * 1.9;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return (
    <div className="shell">
      <Sidebar activeIndex={activeIndex} onJump={onJump} />

      <main className="content">
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 44, fontWeight: 950 }}>HOME — DIGITAL TWIN</div>
          <div style={{ opacity: 0.75, marginTop: 6 }}>an holistic approach to a new digital "data" era</div>
          <img src="/resources/brand/gp_logo.jpg" alt="GP" style={{ height: 34, marginTop: 10 }} />
        </div>

        {chapters.map((c, i) => (
          <VideoChapter
            key={c.title}
            title={c.title}
            videoSrc={c.videoSrc}
            poster={c.poster}
            overlays={c.overlays as any}
            onActive={() => setActiveIndex(i)}
          />
        ))}
      </main>
    </div>
  );
}

