import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Brain, AlertTriangle, TrendingUp, Users, Building2, GraduationCap,
  Stethoscope, Activity, Shield, ChevronDown, ArrowRight, Zap,
  FileText, Clock, CheckCircle, Star, Globe, Heart
} from "lucide-react";



// ── Utility: scroll-triggered reveal ──────────────────────────────────────────
function Reveal({ children, delay = 0, y = 40, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Glass card ─────────────────────────────────────────────────────────────────
function GlassCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.015 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ── Animated counter ───────────────────────────────────────────────────────────
function Counter({ target, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);
  return (
    <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
  );
}

// ── Background orb ─────────────────────────────────────────────────────────────
function RedOrb({ className }) {
  return (
    <div className={`pointer-events-none absolute rounded-full bg-red-600/20 blur-[120px] ${className}`} />
  );
}

// ── Nav ────────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-black/80 backdrop-blur-2xl border-b border-white/10" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9">
            <PulsLogo size={32} />
          </div>
          <span className="text-white font-bold text-xl tracking-widest" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.18em" }}>PULS AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          {["Проблема", "Метрики", "Видение", "Roadmap"].map((item) => (
            <a key={item} href={`#${item}`} className="hover:text-white transition-colors duration-200">{item}</a>
          ))}
        </div>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="px-5 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-colors shadow-lg shadow-red-900/30"
        >
          Связаться
        </motion.a>
      </div>
    </motion.nav>
  );
}

// ── Animated PULS Logo ─────────────────────────────────────────────────────────
function PulsLogo({ size = 120, animate = false }) {
  if (!animate) {
    return (
      <img
        src="/image_a48a78.png"
        width={size}
        height={size}
        alt="PULS AI"
        style={{ objectFit: "contain", display: "block" }}
      />
    );
  }

  return (
    <>
      <style>{`
        @keyframes levitate {
          0%   { transform: translateY(0px);   filter: drop-shadow(0 0 10px rgba(220,38,38,0.55)) drop-shadow(0 0 24px rgba(220,38,38,0.25)); }
          50%  { transform: translateY(-14px); filter: drop-shadow(0 0 22px rgba(220,38,38,0.95)) drop-shadow(0 0 48px rgba(220,38,38,0.5)); }
          100% { transform: translateY(0px);   filter: drop-shadow(0 0 10px rgba(220,38,38,0.55)) drop-shadow(0 0 24px rgba(220,38,38,0.25)); }
        }
        .puls-logo-animated {
          animation: levitate 3.2s ease-in-out infinite;
          cursor: pointer;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease;
          background: transparent !important;
          border: none !important;
          outline: none !important;
        }
        .puls-logo-animated:hover {
          transform: translateY(-6px) scale(1.10) !important;
          animation-play-state: paused;
          filter: drop-shadow(0 0 32px rgba(220,38,38,1))
                  drop-shadow(0 0 64px rgba(220,38,38,0.7)) !important;
        }
      `}</style>
      <img
        src="/image_a48a78.png"
        width={size}
        height={size}
        alt="PULS AI"
        className="puls-logo-animated"
        style={{ objectFit: "contain", display: "block", background: "transparent" }}
      />
    </>
  );
}
// ── Gantt Chart ────────────────────────────────────────────────────────────────
const GANTT_QUARTERS = ["Q1'24","Q2'24","Q3'24","Q4'24","Q1'25","Q2'25","Q3'25","Q4'25","Q1'26","Q2'26","Q3'26","Q4'26"];
const GANTT_ROWS = [
  {
    label: "MVP & Разработка",
    color: "#22c55e",
    bars: [{ from: 0, to: 2 }],
    status: "done",
  },
  {
    label: "Тест. клиники (5)",
    color: "#22c55e",
    bars: [{ from: 1, to: 3 }],
    status: "done",
  },
  {
    label: "Пилот — 1 клиника",
    color: "#22c55e",
    bars: [{ from: 2, to: 4 }],
    status: "done",
  },
  {
    label: "150+ врачей",
    color: "#22c55e",
    bars: [{ from: 3, to: 5 }],
    status: "done",
  },
  {
    label: "10+ клиник / 1000+ врачей",
    color: "#ef4444",
    bars: [{ from: 4, to: 6 }],
    status: "current",
    isNow: true,
  },
  {
    label: "Меморандум УЗ и УН",
    color: "#ef4444",
    bars: [{ from: 4, to: 6 }],
    status: "current",
  },
  {
    label: "B2C Платформа",
    color: "#f97316",
    bars: [{ from: 6, to: 8 }],
    status: "upcoming",
  },
  {
    label: "20 000+ врачей / 15 регионов",
    color: "#f97316",
    bars: [{ from: 6, to: 9 }],
    status: "upcoming",
  },
  {
    label: "Коммерч. запуск Казахстан",
    color: "#a855f7",
    bars: [{ from: 8, to: 10 }],
    status: "upcoming",
  },
  {
    label: "Международная экспансия",
    color: "#a855f7",
    bars: [{ from: 9, to: 12 }],
    status: "upcoming",
  },
];

// Current position = Q1'25 = index 4 (between 4 and 5)
const NOW_IDX = 4.5;

function GanttChart() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const total = GANTT_QUARTERS.length;

  return (
    <div ref={ref} style={{ minWidth: 520 }}>
      {/* Quarter headers */}
      <div style={{ display: "grid", gridTemplateColumns: `180px repeat(${total}, 1fr)`, marginBottom: 8 }}>
        <div />
        {GANTT_QUARTERS.map((q, i) => (
          <div key={i} style={{ textAlign: "center", fontSize: 10, color: i === Math.floor(NOW_IDX) ? "#ef4444" : "rgba(255,255,255,0.35)", fontWeight: i === Math.floor(NOW_IDX) ? 700 : 400, padding: "0 2px" }}>
            {q}
          </div>
        ))}
      </div>

      {/* Rows */}
      <div style={{ position: "relative" }}>
        {/* "Мы здесь" vertical line */}
        <div style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `calc(180px + ${(NOW_IDX / total) * 100}% - ${(NOW_IDX / total) * 180 / total}px)`,
          width: 2,
          background: "rgba(239,68,68,0.7)",
          zIndex: 10,
          pointerEvents: "none",
        }}>
          <div style={{ position: "absolute", top: -22, left: "50%", transform: "translateX(-50%)", background: "#ef4444", color: "white", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4, whiteSpace: "nowrap" }}>
            МЫ ЗДЕСЬ
          </div>
        </div>

        {GANTT_ROWS.map((row, ri) => (
          <div key={ri} style={{ display: "grid", gridTemplateColumns: `180px repeat(${total}, 1fr)`, marginBottom: 6, alignItems: "center" }}>
            {/* Label */}
            <div style={{ fontSize: 11, color: row.status === "done" ? "rgba(255,255,255,0.7)" : row.status === "current" ? "#fca5a5" : "rgba(255,255,255,0.35)", paddingRight: 10, lineHeight: 1.3 }}>
              {row.label}
            </div>

            {/* Grid cells with bar */}
            {GANTT_QUARTERS.map((_, qi) => {
              const inBar = row.bars.some(b => qi >= b.from && qi < b.to);
              const isStart = row.bars.some(b => qi === b.from);
              const isEnd = row.bars.some(b => qi === b.to - 1);
              return (
                <div
                  key={qi}
                  style={{
                    height: 22,
                    background: qi % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                    borderRadius: 0,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {inBar && (
                    <motion.div
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={inView ? { scaleX: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.6, delay: ri * 0.05 + 0.1, ease: "easeOut" }}
                      style={{
                        transformOrigin: "left",
                        position: "absolute",
                        inset: "3px 0",
                        background: row.color,
                        opacity: row.status === "upcoming" ? 0.45 : row.status === "current" ? 0.85 : 0.7,
                        borderRadius: `${isStart ? "6px" : "0"} ${isEnd ? "6px" : "0"} ${isEnd ? "6px" : "0"} ${isStart ? "6px" : "0"}`,
                        boxShadow: row.status === "current" ? `0 0 8px ${row.color}88` : "none",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 20, marginTop: 16, flexWrap: "wrap" }}>
        {[
          { color: "#22c55e", label: "Завершено" },
          { color: "#ef4444", label: "В процессе" },
          { color: "#f97316", label: "Планируется" },
          { color: "#a855f7", label: "Масштабирование" },
        ].map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(255,255,255,0.5)" }}>
            <div style={{ width: 24, height: 8, borderRadius: 4, background: l.color, opacity: 0.8 }} />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Growth Chart ────────────────────────────────────────────────────────────
function GrowthChart() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const raf = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      setProgress(p);
      if (p < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [inView]);

  const data = [
    { label: "Q1'24", doctors: 0,     clinics: 0  },
    { label: "Q2'24", doctors: 20,    clinics: 2  },
    { label: "Q3'24", doctors: 80,    clinics: 5  },
    { label: "Q4'24", doctors: 150,   clinics: 7  },
    { label: "Q1'25", doctors: 600,   clinics: 10 },
    { label: "Q2'25", doctors: 1000,  clinics: 10 },
    { label: "Q4'25", doctors: 5000,  clinics: 30, future: true },
    { label: "Q2'26", doctors: 20000, clinics: 80, future: true },
  ];

  const W = 800, H = 280, PL = 58, PR = 16, PT = 28, PB = 44;
  const chartW = W - PL - PR, chartH = H - PT - PB;
  const maxDoc = 20000;
  const xStep = chartW / (data.length - 1);
  const nowIdx = 5;

  const docPts = data.map((d, i) => [PL + i * xStep, PT + chartH - (d.doctors / maxDoc) * chartH]);

  const toPath = (pts) => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const toArea = (pts) => `${toPath(pts)} L${pts[pts.length-1][0].toFixed(1)},${(PT+chartH).toFixed(1)} L${pts[0][0].toFixed(1)},${(PT+chartH).toFixed(1)} Z`;

  const clipW = Math.max(0, progress * chartW);
  const gridVals = [0, 5000, 10000, 15000, 20000];

  return (
    <div ref={ref} style={{ width: "100%", overflowX: "auto" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: 320, display: "block" }}>
        <defs>
          <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </linearGradient>
          <clipPath id="cReveal">
            <rect x={PL} y={0} width={clipW} height={H} />
          </clipPath>
        </defs>

        {gridVals.map((v, i) => {
          const y = PT + chartH - (v / maxDoc) * chartH;
          return (
            <g key={i}>
              <line x1={PL} y1={y} x2={W - PR} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <text x={PL - 4} y={y + 3} textAnchor="end" fill="rgba(255,255,255,0.22)" fontSize="8">
                {v >= 1000 ? `${v/1000}k` : v}
              </text>
            </g>
          );
        })}

        {/* Now line */}
        <line x1={PL + nowIdx * xStep} y1={PT} x2={PL + nowIdx * xStep} y2={PT + chartH}
          stroke="rgba(239,68,68,0.5)" strokeWidth="1.5" strokeDasharray="5,3" />
        <text x={PL + nowIdx * xStep} y={PT - 6} textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="bold">МЫ ЗДЕСЬ ▼</text>

        {/* Future zone */}
        <rect x={PL + (nowIdx + 0.5) * xStep} y={PT} width={chartW - (nowIdx + 0.5) * xStep} height={chartH}
          fill="rgba(255,255,255,0.012)" />
        <text x={PL + (nowIdx + 2) * xStep} y={PT + 14} textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="8">ПРОГНОЗ</text>

        {/* Area + line */}
        <path d={toArea(docPts)} fill="url(#docGrad)" clipPath="url(#cReveal)" />
        <path d={toPath(docPts)} fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round" clipPath="url(#cReveal)" />

        {/* Dots */}
        {docPts.map((p, i) => {
          if (progress < i / (data.length - 1)) return null;
          return (
            <g key={i}>
              <circle cx={p[0]} cy={p[1]} r={5} fill={data[i].future ? "#0f0404" : "#ef4444"}
                stroke="#ef4444" strokeWidth="2" />
              {!data[i].future && (
                <text x={p[0]} y={p[1] - 9} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7.5">
                  {data[i].doctors >= 1000 ? `${data[i].doctors/1000}k` : data[i].doctors}
                </text>
              )}
            </g>
          );
        })}

        {/* X labels */}
        {data.map((d, i) => (
          <text key={i} x={PL + i * xStep} y={PT + chartH + 14}
            textAnchor="middle" fill="rgba(255,255,255,0.28)" fontSize="8">{d.label}</text>
        ))}

        {/* Axes */}
        <line x1={PL} y1={PT} x2={PL} y2={PT + chartH} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <line x1={PL} y1={PT + chartH} x2={W - PR} y2={PT + chartH} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

        {/* Y axis label */}
        <text x={10} y={PT + chartH / 2} textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="8"
          transform={`rotate(-90, 10, ${PT + chartH / 2})`}>Врачи</text>

        {/* Legend */}
        <circle cx={PL + 4} cy={PT + chartH + 32} r={3.5} fill="#ef4444" />
        <text x={PL + 12} y={PT + chartH + 36} fill="rgba(255,255,255,0.35)" fontSize="8">Количество врачей в системе</text>
      </svg>
    </div>
  );
}

// ── Gantt Chart ──────────────────────────────────────────────────────────────
function GanttChart() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const raf = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1200, 1);
      setProgress(p);
      if (p < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [inView]);

  const quarters = ["Q1'24","Q2'24","Q3'24","Q4'24","Q1'25","Q2'25","Q3'25","Q4'25","Q1'26","Q2'26","Q3'26","Q4'26"];
  const nowQ = 5;
  const tracks = [
    { label: "MVP разработка",        start: 0, end: 2,  done: true  },
    { label: "Тестовые клиники",       start: 1, end: 3,  done: true  },
    { label: "Привлечение инвестиций", start: 2, end: 4,  done: true  },
    { label: "PULS AI B2B запуск",     start: 3, end: 5,  done: true  },
    { label: "Меморандум УЗ/УН",       start: 4, end: 6,  done: false },
    { label: "B2C платформа",          start: 5, end: 7,  done: false },
    { label: "B2University",           start: 6, end: 8,  done: false },
    { label: "15 регионов",            start: 6, end: 9,  done: false },
    { label: "Коммерч. запуск",        start: 8, end: 12, done: false },
  ];

  const W = 800, rowH = 26, gap = 5, PL = 132, PR = 16, PT = 24;
  const totalH = PT + tracks.length * (rowH + gap) + 24;
  const qW = (W - PL - PR) / quarters.length;

  return (
    <div ref={ref} style={{ width: "100%", overflowX: "auto" }}>
      <svg viewBox={`0 0 ${W} ${totalH}`} style={{ width: "100%", minWidth: 340, display: "block" }}>
        {quarters.map((q, i) => (
          <g key={i}>
            <line x1={PL + i * qW} y1={PT - 4} x2={PL + i * qW} y2={totalH - 18}
              stroke={i === nowQ ? "rgba(239,68,68,0.45)" : "rgba(255,255,255,0.05)"}
              strokeWidth={i === nowQ ? 1.5 : 1} />
            <text x={PL + i * qW + qW / 2} y={PT - 8} textAnchor="middle"
              fill={i === nowQ ? "#ef4444" : "rgba(255,255,255,0.22)"} fontSize="8"
              fontWeight={i === nowQ ? "bold" : "normal"}>{q}</text>
          </g>
        ))}
        <text x={PL + nowQ * qW} y={totalH - 4} textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="bold">▲ Сейчас</text>

        {tracks.map((t, i) => {
          const y = PT + i * (rowH + gap);
          const x = PL + t.start * qW;
          const w = (t.end - t.start) * qW * progress;
          return (
            <g key={i}>
              <text x={PL - 6} y={y + rowH / 2 + 3.5} textAnchor="end"
                fill={t.done ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.28)"} fontSize="8.5">{t.label}</text>
              <rect x={PL} y={y + 4} width={W - PL - PR} height={rowH - 8} rx="3" fill="rgba(255,255,255,0.025)" />
              <rect x={x} y={y + 4} width={Math.max(0, w)} height={rowH - 8} rx="3"
                fill={t.done ? "rgba(239,68,68,0.75)" : "transparent"}
                stroke={t.done ? "none" : "rgba(239,68,68,0.5)"}
                strokeWidth="1.5"
                strokeDasharray={t.done ? "none" : "5,3"}
              />
              {progress > 0.05 && <circle cx={x} cy={y + rowH / 2} r="2.5" fill="#ef4444" opacity="0.9" />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.18], [1, 0.94]);

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ backgroundColor: "#080808", color: "white", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        html, body, #root { background-color: #080808 !important; color: white; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #dc2626; border-radius: 2px; }
        * { box-sizing: border-box; }

        @keyframes levitate {
          0%   { transform: translateY(0px);   box-shadow: 0 0 24px 6px rgba(220,38,38,0.35), 0 0 60px 12px rgba(220,38,38,0.15); }
          50%  { transform: translateY(-14px); box-shadow: 0 0 40px 14px rgba(220,38,38,0.55), 0 0 90px 24px rgba(220,38,38,0.25); }
          100% { transform: translateY(0px);   box-shadow: 0 0 24px 6px rgba(220,38,38,0.35), 0 0 60px 12px rgba(220,38,38,0.15); }
        }

        .logo-levitate {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          width: 128px;
          height: 128px;
          animation: levitate 3.6s ease-in-out infinite;
        }

        @media (min-width: 768px) {
          .logo-levitate {
            width: 192px;
            height: 192px;
          }
        }
      `}</style>

      <Nav />

      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        {/* Animated background orbs */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-15%] left-[50%] -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-gradient-radial from-red-700/30 to-transparent blur-[130px]"
        />
        <RedOrb className="w-64 h-64 top-20 right-[10%]" />
        <RedOrb className="w-48 h-48 bottom-32 left-[8%]" />

        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "60px 60px" }}
        />

        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="relative z-10 text-center max-w-5xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-medium mb-8"
          >
            <Zap size={14} className="text-red-400" />
            AI экосистема нового поколения
          </motion.div>

          {/* Giant logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center mb-8"
          >
            <PulsLogo size={180} animate={true} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none tracking-tight"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="text-white">PULS AI</span>
            <br />
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-700 bg-clip-text text-transparent">
              ЭКОСИСТЕМА
            </span>
            <br />
            <span className="text-white/80 text-4xl md:text-5xl lg:text-6xl">цифровой медицины</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Интеллектуальный ассистент для врачей, пациентов, клиник и медвузов.
            Ставим точный диагноз, назначаем лечение и минимизируем ошибки на основе протоколов МЗ РК.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(220,38,38,0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold text-base shadow-xl shadow-red-900/40 flex items-center gap-2 justify-center"
            >
              Узнать больше <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-2xl border border-white/15 bg-white/5 text-white font-semibold text-base backdrop-blur-sm hover:border-red-500/40 transition-colors"
            >
              Смотреть презентацию
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs"
        >
          <span>Прокрутите вниз</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── ПРОБЛЕМА ──────────────────────────────────────────────────────────── */}
      <section id="Проблема" className="relative py-32 px-6 overflow-hidden">
        <RedOrb className="w-96 h-96 -top-20 -left-20" />
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-red-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">Почему это важно</p>
            <h2
              className="text-4xl md:text-6xl font-black text-white mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ПРОБЛЕМА
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Казахстанская медицина сталкивается с системными вызовами, требующими технологического решения
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <FileText size={28} className="text-red-400" />,
                number: 500000,
                suffix: "+",
                prefix: "",
                label: "ошибок (дефектов)",
                desc: "Ежегодно фиксируется более полумиллиона медицинских дефектов в системе здравоохранения РК",
                color: "from-red-900/30 to-transparent",
              },
              {
                icon: <AlertTriangle size={28} className="text-orange-400" />,
                number: 10000000000,
                suffix: "₸",
                prefix: "",
                label: "штрафов ежегодно",
                desc: "Медицинские учреждения несут колоссальные финансовые потери из-за нарушений протоколов",
                color: "from-orange-900/20 to-transparent",
              },
              {
                icon: <TrendingUp size={28} className="text-red-300" />,
                number: 60,
                suffix: "%",
                prefix: "+",
                label: "рост жалоб за 5 лет",
                desc: "Количество жалоб на врачей и клиники выросло на 60,8% за последние пять лет",
                color: "from-red-800/20 to-transparent",
              },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <GlassCard className="p-8 h-full relative overflow-hidden group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-60 group-hover:opacity-90 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 mb-6">
                      {item.icon}
                    </div>
                    <div
                      className="text-4xl md:text-5xl font-black text-white mb-1"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {item.prefix}<Counter target={item.number} suffix={item.suffix} />
                    </div>
                    <div className="text-red-400 font-semibold text-sm mb-4 uppercase tracking-wide">{item.label}</div>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── РЕШЕНИЕ ───────────────────────────────────────────────────────────── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <p className="text-red-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">Наш ответ</p>
              <h2
                className="text-4xl md:text-6xl font-black text-white mb-6"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                РЕШЕНИЕ
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                PULS AI — интеллектуальный ассистент для врачей, помогающий ставить точный диагноз, назначать лечение и минимизировать ошибки на основе медицинских протоколов МЗ РК и НПА.
              </p>
              <div className="space-y-4">
                {[
                  "Автоматическая проверка назначений по протоколам МЗ РК",
                  "Снижение медицинских ошибок и штрафов для клиник",
                  "Доступный AI-ассистент для каждого врача в реальном времени",
                  "Образовательный модуль для медицинских ВУЗов",
                ].map((feat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle size={18} className="text-red-500 mt-0.5 shrink-0" />
                    <span className="text-white/70">{feat}</span>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <GlassCard className="p-8 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-red-600/15 blur-3xl" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Brain size={24} className="text-red-400" />
                    <span className="text-white font-semibold">PULS AI — Главный экран</span>
                  </div>
                  {/* Mockup UI */}
                  <div className="space-y-3">
                    {["Анализ симптомов...", "Подбор протокола лечения МЗ РК", "Проверка назначений"].map((step, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.3 + 0.4, duration: 0.7, ease: "easeOut" }}
                        style={{ transformOrigin: "left" }}
                        className="h-10 rounded-xl bg-gradient-to-r from-white/10 to-white/5 border border-white/10 flex items-center px-4 gap-3"
                      >
                        <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                        <span className="text-white/60 text-sm">{step}</span>
                        {i < 2 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.3 + 1 }}
                            className="ml-auto"
                          >
                            <CheckCircle size={14} className="text-green-400" />
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                    <div className="mt-6 p-4 rounded-xl bg-red-900/20 border border-red-500/20">
                      <p className="text-red-300 text-xs font-medium uppercase tracking-wide mb-1">Результат</p>
                      <p className="text-white text-sm">Протокол подобран. Ошибок не обнаружено. ✓</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── МЕТРИКИ ───────────────────────────────────────────────────────────── */}
      <section id="Метрики" className="relative py-24 px-6 overflow-hidden">
        <RedOrb className="w-80 h-80 top-0 right-0" />
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-red-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">Наши результаты</p>
            <h2
              className="text-4xl md:text-6xl font-black text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              МЕТРИКИ
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {[
              { icon: <Building2 size={22} className="text-red-400" />, num: 10, suf: "+", label: "Медицинских учреждений", sub: "государственные" },
              { icon: <Stethoscope size={22} className="text-red-400" />, num: 1000, suf: "+", label: "Врачей", sub: "в системе" },
              { icon: <Activity size={22} className="text-red-400" />, num: 60, suf: "%", label: "Эффективность", sub: "повышение точности" },
              { icon: <Star size={22} className="text-red-400" />, num: 700, suf: "M ₸", label: "Оценка проекта", sub: "инвестиции" },
              { icon: <Shield size={22} className="text-red-400" />, num: 2, suf: "", label: "Меморандума", sub: "с УЗ и УН" },
            ].map((m, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <GlassCard className="p-6 text-center group h-full">
                  <div className="flex justify-center mb-4">
                    <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                      {m.icon}
                    </div>
                  </div>
                  <div
                    className="text-3xl md:text-4xl font-black text-white mb-1"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    <Counter target={m.num} suffix={m.suf} />
                  </div>
                  <div className="text-white/70 text-sm font-medium mb-1">{m.label}</div>
                  <div className="text-white/30 text-xs">{m.sub}</div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ВИДЕНИЕ ───────────────────────────────────────────────────────────── */}
      <section id="Видение" className="relative py-32 px-6 overflow-hidden">
        <RedOrb className="w-72 h-72 bottom-0 left-0" />
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-red-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">Наши направления</p>
            <h2
              className="text-4xl md:text-6xl font-black text-white mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ВИДЕНИЕ
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Четыре ключевых продукта для полного охвата рынка цифровой медицины
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                badge: "B2C",
                icon: <Heart size={32} className="text-red-400" />,
                title: "Персональный ассистент для врача",
                desc: "Умный помощник в кармане каждого специалиста. Мгновенный доступ к протоколам МЗ РК, подбор лечения и проверка назначений в реальном времени.",
                tag: "Для врачей",
                gradient: "from-red-900/40 via-transparent",
              },
              {
                badge: "B2C",
                icon: <Globe size={32} className="text-red-300" />,
                title: "Медицинский агрегатор",
                desc: "Платформа врач/медсестра/аналитика на дому. Объединяет пациентов и специалистов, обеспечивая качественную медицинскую помощь из любой точки страны.",
                tag: "Для пациентов",
                gradient: "from-rose-900/30 via-transparent",
              },
              {
                badge: "B2B / B2G",
                icon: <Building2 size={32} className="text-orange-400" />,
                title: "Комплекс для клиник",
                desc: "Полный цифровой комплекс по клиническим протоколам и нормативно-правовым актам. Снижение штрафов, автоматизация документооборота и контроль качества.",
                tag: "Для клиник и государства",
                gradient: "from-orange-900/30 via-transparent",
              },
              {
                badge: "B2University",
                icon: <GraduationCap size={32} className="text-red-400" />,
                title: "Ситуационный экзаменатор",
                desc: "Революционный тренажёр для медицинских ВУЗов. Реалистичные клинические сценарии, адаптивное тестирование и подготовка будущих врачей по актуальным стандартам.",
                tag: "Для медвузов",
                gradient: "from-red-800/30 via-transparent",
              },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <GlassCard className="p-8 h-full relative overflow-hidden group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-bold tracking-wide uppercase">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4">{item.desc}</p>
                    <div className="flex items-center gap-2 text-white/30 text-xs">
                      <Users size={12} />
                      {item.tag}
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROADMAP ───────────────────────────────────────────────────────────── */}
      <section id="Roadmap" className="relative py-32 px-4 overflow-hidden">
        <RedOrb className="w-96 h-96 top-20 right-[-10%]" />
        <RedOrb className="w-64 h-64 bottom-20 left-[-5%]" />
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-16">
            <p className="text-red-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">Наш путь</p>
            <h2
              className="text-4xl md:text-6xl font-black text-white mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ROADMAP
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              От идеи до масштабирования — чёткий план развития PULS AI
            </p>
          </Reveal>

          {/* Growth chart */}
          <Reveal delay={0.05}>
            <GlassCard className="p-6 md:p-8 mb-6" hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp size={18} className="text-red-400" />
                <span className="text-white/70 text-sm font-semibold uppercase tracking-widest">Рост врачей в системе</span>
              </div>
              <GrowthChart />
            </GlassCard>
          </Reveal>

          {/* Gantt chart */}
          <Reveal delay={0.1}>
            <GlassCard className="p-6 md:p-8 mb-8" hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <Clock size={18} className="text-red-400" />
                <span className="text-white/70 text-sm font-semibold uppercase tracking-widest">График реализации</span>
                <div className="ml-auto flex items-center gap-4 text-xs text-white/30">
                  <span className="flex items-center gap-1.5"><span style={{display:"inline-block",width:20,height:8,background:"rgba(239,68,68,0.75)",borderRadius:2}} /> Выполнено</span>
                  <span className="flex items-center gap-1.5"><span style={{display:"inline-block",width:20,height:8,border:"1.5px dashed rgba(239,68,68,0.5)",borderRadius:2}} /> Планируется</span>
                </div>
              </div>
              <GanttChart />
            </GlassCard>
          </Reveal>

          {/* Phase cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { period: "2024 Q1–Q2", title: "Старт", items: ["MVP PULS AI", "5 тест. клиник"], status: "done" },
              { period: "2024 Q3–Q4", title: "Пилот", items: ["1 клиника", "150+ врачей", "Инвестиции"], status: "done" },
              { period: "2025 Q1–Q2", title: "Мы здесь 📍", items: ["10+ клиник", "1000+ врачей", "60% эффект.", "Меморандум"], status: "current" },
              { period: "2025–2026",  title: "Масштаб", items: ["20 000+ врачей", "15 регионов", "Коммерч. запуск"], status: "upcoming" },
            ].map((step, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <GlassCard className={`p-5 h-full relative overflow-hidden ${step.status === "current" ? "border-red-500/50" : ""}`}>
                  {step.status === "current" && <div className="absolute inset-0 bg-gradient-to-br from-red-900/25 to-transparent" />}
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 rounded-full shrink-0 ${step.status === "done" ? "bg-green-400" : step.status === "current" ? "bg-red-500" : "bg-white/20"}`} />
                      <span className={`text-xs font-bold uppercase tracking-wider ${step.status === "done" ? "text-green-400" : step.status === "current" ? "text-red-400" : "text-white/30"}`}>{step.period}</span>
                    </div>
                    <h3 className="text-white font-bold text-base mb-3">{step.title}</h3>
                    <ul className="space-y-1">
                      {step.items.map((it, j) => (
                        <li key={j} className="text-white/50 text-xs flex items-start gap-1.5">
                          <span className="mt-1 shrink-0">·</span>{it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION / CTA ─────────────────────────────────────────────────────── */}
      <section id="contact" className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.22, 0.12] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="w-[700px] h-[700px] rounded-full bg-gradient-radial from-red-700/40 to-transparent blur-[100px]"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Reveal>
            <div className="flex justify-center mb-8">
              <PulsLogo size={90} animate={true} />
            </div>
            <p className="text-red-500 text-sm font-semibold tracking-[0.25em] uppercase mb-4">Наша миссия</p>
            <h2
              className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              МЫ УЛУЧШАЕМ ЗДОРОВЬЕ НАЦИИ
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-4 max-w-2xl mx-auto">
              Объединяя людей, медицину и образование в единую AI экосистему
            </p>
            <p className="text-white/30 text-base mb-12 italic">
              "Делаем медицину ближе и доступнее"
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 0 50px rgba(220,38,38,0.55)" }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-base shadow-2xl shadow-red-900/50 flex items-center gap-3 justify-center"
              >
                Стать партнёром <ArrowRight size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 rounded-2xl border border-white/15 bg-white/5 text-white font-semibold text-base backdrop-blur-sm hover:border-red-500/40 transition-colors"
              >
                info@pulsai.kz
              </motion.button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PulsLogo size={28} />
            <span className="text-white/60 text-sm" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em" }}>PULS AI</span>
          </div>
          <p className="text-white/25 text-xs text-center">
            © 2025 PULS Systems. AI экосистема цифровой медицины Казахстана.
          </p>
          <div className="flex items-center gap-3 text-white/25 text-xs">
            <span>CEO: Женьдос Аренов</span>
            <span>·</span>
            <span>+7 705 351 3455</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
