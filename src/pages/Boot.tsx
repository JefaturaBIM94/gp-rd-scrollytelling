import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { preloadVideos } from "../utils/preloadVideos";

type Props = {
  onDone: () => void;
};

export default function Boot({ onDone }: Props) {
  const [p, setP] = useState(0);
  const [ready, setReady] = useState(false);

  const items = useMemo(
    () => [
      { src: "/resources/rd/v01.mp4", weight: 1 },
      { src: "/resources/rd/v02.mp4", weight: 1 },
      { src: "/resources/rd/v03.mp4", weight: 1 },
    ],
    []
  );

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await preloadVideos(items, (x) => {
        if (!cancelled) setP(x);
      });

      if (cancelled) return;

      setReady(true);

      // “beat” dramático antes de entrar
      setTimeout(() => {
        onDone();
      }, 600);
    })();

    return () => {
      cancelled = true;
    };
  }, [items, onDone]);

  const pct = Math.round(p * 100);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#050505",
        color: "#eaeaea",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow sutil */}
      <div
        style={{
          position: "absolute",
          inset: -200,
          background:
            "radial-gradient(800px 400px at 30% 30%, rgba(66,135,245,0.20), transparent 60%), radial-gradient(900px 500px at 70% 60%, rgba(255,255,255,0.08), transparent 65%)",
          filter: "blur(0px)",
        }}
      />

      {/* Legend background (soft, premium) */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(/resources/brand/grupogp_legend.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.10,
          mixBlendMode: "screen",
          filter: "saturate(1.1) contrast(1.05)",
          pointerEvents: "none",
        }}
        initial={{ opacity: 0.0, scale: 1.02 }}
        animate={{ opacity: 0.10, scale: 1.0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Subtle shimmer sweep */}
      <motion.div
        style={{
          position: "absolute",
          inset: -200,
          background:
            "linear-gradient(120deg, transparent 0%, rgba(66,135,245,0.10) 35%, rgba(255,255,255,0.08) 50%, rgba(66,135,245,0.10) 65%, transparent 100%)",
          transform: "translateX(-30%)",
          pointerEvents: "none",
        }}
        animate={{ x: ["-30%", "30%", "-30%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div style={{ width: 720, maxWidth: "92vw", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <img src="/resources/brand/gp_logo.jpg" alt="GP" style={{ height: 34 }} />
          <div style={{ fontWeight: 800, letterSpacing: "0.12em", fontSize: 12, opacity: 0.85 }}>
            R&amp;D SHOWCASE
          </div>
        </div>

        <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.0, marginBottom: 10 }}>
          DIGITAL TWIN
        </div>

        <div style={{ fontSize: 16, opacity: 0.78, marginBottom: 26 }}>
          an holistic approach to a new digital “data” era
        </div>

        {/* Timebar */}
        <div
          style={{
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.04)",
            padding: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ fontSize: 12, letterSpacing: "0.10em", opacity: 0.75 }}>
              INITIALIZING EXPERIENCE
            </div>
            <div style={{ fontSize: 12, opacity: 0.85 }}>{pct}%</div>
          </div>

          <div
            style={{
              height: 10,
              borderRadius: 999,
              background: "rgba(255,255,255,0.10)",
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                height: "100%",
                width: `${pct}%`,
                borderRadius: 999,
                background: "rgba(66,135,245,0.85)",
              }}
              initial={{ width: "0%" }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            />
          </div>

          <div style={{ marginTop: 10, fontSize: 12, opacity: 0.75 }}>
            <AnimatePresence mode="wait">
              {!ready ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  Loading videos &amp; UI layers…
                </motion.span>
              ) : (
                <motion.span
                  key="ready"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  Ready.
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div style={{ marginTop: 18, fontSize: 12, opacity: 0.55 }}>
          Tip: scroll controls the story.
        </div>
      </div>
    </div>
  );
}
