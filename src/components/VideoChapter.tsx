import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clamp01 } from "../utils/useScrollProgress";

type Overlay =
  | { id: string; start: number; end: number; type: "tag"; payload: { text: string } }
  | {
      id: string;
      start: number;
      end: number;
      type: "kpis";
      payload: { title: string; items: { label: string; value: string }[] };
    }
  | {
      id: string;
      start: number;
      end: number;
      type: "chip";
      payload: { label: string; value: string; corner?: "br" | "tr" | "tl" | "bl" };
    }
  | {
      id: string;
      start: number;
      end: number;
      type: "card";
      payload: {
        title: string;
        body: string;
        corner?: "br" | "tr" | "tl" | "bl";
      };
    };

type Props = {
  title: string;
  videoSrc: string;
  poster?: string;
  overlays: Overlay[];
  onActive?: () => void;
};

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function inWindow(p: number, s: number, e: number) {
  return p >= s && p <= e;
}

export default function VideoChapter({ videoSrc, poster, overlays, onActive }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [p, setP] = useState(0);

  // progreso local del capítulo 0..1 (scroll)
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // start/end offsets para que el sticky se sienta bien
      const start = vh * 0.85; // cuando entra
      const end = vh * 0.15;   // cuando sale

      const total = r.height - (start - end);
      const done = start - r.top;

      setP(clamp01(done / Math.max(1, total)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // scrub por scroll
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const raf = requestAnimationFrame(() => {
      if (!Number.isFinite(v.duration) || v.duration <= 0) return;
      const eased = easeInOutCubic(p);
      const PLAY_WINDOW = 0.90; // 90% del video
      v.currentTime = eased * v.duration * PLAY_WINDOW;
    });

    return () => cancelAnimationFrame(raf);
  }, [p]);

  // marcar capítulo activo (para sidebar)
  useEffect(() => {
    if (p > 0.03 && p < 0.97) onActive?.();
  }, [p, onActive]);

  const activeOverlays = useMemo(() => overlays.filter(o => inWindow(p, o.start, o.end)), [p, overlays]);

  return (
    <section ref={sectionRef as any} className="chapter">
      <div className="stickyFrame">
        <div className="videoRow">
          <video
            ref={videoRef}
            src={videoSrc}
            poster={poster}
            preload="metadata"
            muted
            playsInline
          />
        </div>

        <div className="overlayLayer">
          <AnimatePresence>
            {activeOverlays.map((o) => {
              if (o.type === "tag") {
                return (
                  <motion.div
                    key={o.id}
                    className="tag"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {o.payload.text}
                  </motion.div>
                );
              }

              if (o.type === "kpis") {
                return (
                  <motion.div
                    key={o.id}
                    className="kpiPanel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="kpiTitle">{o.payload.title}</div>
                    {o.payload.items.map((it) => (
                      <div className="kpiItem" key={it.label}>
                        <span className="kpiLabel">{it.label}</span>
                        <b className="kpiValue">{it.value}</b>
                      </div>
                    ))}
                  </motion.div>
                );
              }

              if (o.type === "chip") {
                const corner = o.payload.corner ?? "br";
                return (
                  <motion.div
                    key={o.id}
                    className={`chip chip--${corner}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="chipLabel">{o.payload.label}</div>
                    <div className="chipValue">{o.payload.value}</div>
                  </motion.div>
                );
              }

              if (o.type === "card") {
                const corner = o.payload.corner ?? "tr";
                return (
                  <motion.div
                    key={o.id}
                    className={`infoCard infoCard--${corner}`}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="infoCardTitle">{o.payload.title}</div>
                    <div className="infoCardBody">{o.payload.body}</div>
                  </motion.div>
                );
              }

              return null;
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
