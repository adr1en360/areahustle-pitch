import { motion } from "framer-motion";
import { SlideShell } from "./SlideShell";
import { Check, X, Mic, Zap, Database } from "lucide-react";

/* ── Table row stagger ── */
const rowReveal = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const moatCardZoom = {
  hidden: { opacity: 0, scale: 0.2, rotateY: -20, z: -400 },
  visible: (i: number) => ({
    opacity: 1, scale: 1, rotateY: 0, z: 0,
    transition: { duration: 0.8, delay: 1.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/* Feature comparison data */
const FEATURES = [
  "Artisan Verification",
  "Secure Payment / Escrow",
  "Voice-First Job Posting",
  "AI Agent Matching (Phone Calls)",
  "Credit Data Generation",
  "Financial Passport / Proof Card",
  "Trust Profiles / Ratings",
];

const COMPETITORS = [
  {
    name: "Wrkman",
    features: [true, true, false, false, false, false, true],
    notes: ["Background", "In-app + 3% cashback", "", "", "", "", "5-star + reviews"],
  },
  {
    name: "Gotwork",
    features: [true, true, false, false, false, false, true],
    notes: ["NIN/Address verified", "Paystack escrow", "", "", "", "", "Reviews + chat"],
  },
  {
    name: "Tuse",
    features: [true, true, false, false, false, false, true],
    notes: ["Background", "Secure payments", "", "", "", "", "Ratings"],
  },
  {
    name: "CitiTasker",
    features: [true, true, false, false, false, false, true],
    notes: ["Identity verified", "Escrow", "", "", "", "", "Ratings + 25 cities"],
  },
  {
    name: "Tasker4U",
    features: [true, true, false, false, false, false, true],
    notes: ["Identity", "Escrow + wallet", "", "", "", "", "Reviews + invoicing"],
  },
  {
    name: "AreaHustle",
    features: [true, true, true, true, true, true, true],
    notes: ["NIN + Liveness", "Paystack escrow", "AI Voice", "Auto-books", "CRC-aligned", "Shareable card", "Composite score"],
    highlight: true,
  },
];

/* Moat bullets */
const OUR_MOAT = [
  {
    Icon: Mic,
    title: "Voice-first",
    desc: "Zero typing. Post a job by talking. Works for low-literacy users.",
    color: "pitch-icon--violet",
  },
  {
    Icon: Zap,
    title: "AI Phone Calls",
    desc: "We don't send notifications. We call workers directly and auto-book.",
    color: "pitch-icon--green",
  },
  {
    Icon: Database,
    title: "Credit Data Byproduct",
    desc: "Every completed job generates verified financial data. The marketplace isn't the endgame — the financial identity is.",
    color: "pitch-icon--blue",
  },
];

export function SlideCompetition() {
  return (
    <SlideShell slideNumber={7} id="competition">
      <div className="flex flex-col justify-center flex-1" style={{ perspective: 800 }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="pitch-label mb-3"
        >
          Competition
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="pitch-display text-2xl sm:text-4xl md:text-4xl max-w-4xl mb-6"
        >
          Five platforms match jobs. <span className="pitch-accent">None build identities.</span>
        </motion.h2>

        {/* ── Comparison Table ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="pitch-float-card p-0 overflow-hidden mb-6"
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
            <thead>
              <tr style={{ background: "#f8f9fa", borderBottom: "2px solid #e8eaed" }}>
                <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700, color: "#3c4043", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Feature
                </th>
                {COMPETITORS.map((c) => (
                  <th
                    key={c.name}
                    style={{
                      padding: "10px 8px",
                      textAlign: "center",
                      fontWeight: 700,
                      color: c.highlight ? "#059669" : "#5f6368",
                      fontSize: "11px",
                      background: c.highlight ? "#ecfdf5" : undefined,
                      minWidth: "72px",
                    }}
                  >
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURES.map((feature, fi) => (
                <motion.tr
                  key={feature}
                  custom={fi}
                  variants={rowReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.3 }}
                  style={{
                    borderBottom: "1px solid #f1f3f4",
                    background: fi % 2 === 0 ? "#ffffff" : "#fafbfc",
                  }}
                >
                  <td style={{ padding: "8px 12px", fontWeight: 500, color: "#3c4043" }}>
                    {feature}
                  </td>
                  {COMPETITORS.map((c) => (
                    <td
                      key={`${c.name}-${fi}`}
                      style={{
                        padding: "8px",
                        textAlign: "center",
                        background: c.highlight ? "#f0fdf8" : undefined,
                      }}
                    >
                      {c.features[fi] ? (
                        <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
                          <Check
                            className="w-4 h-4"
                            style={{ color: c.highlight ? "#059669" : "#34a853" }}
                          />
                          {c.notes[fi] && (
                            <span style={{ fontSize: "9px", color: c.highlight ? "#047857" : "#80868b", fontWeight: c.highlight ? 600 : 400 }}>
                              {c.notes[fi]}
                            </span>
                          )}
                        </span>
                      ) : (
                        <X className="w-4 h-4 mx-auto" style={{ color: "#dadce0" }} />
                      )}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Our Moat — 3 cards */}
        <div className="grid md:grid-cols-3 gap-3" style={{ transformStyle: "preserve-3d" }}>
          {OUR_MOAT.map((m, i) => (
            <motion.div
              key={m.title}
              custom={i}
              variants={moatCardZoom}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              className="pitch-layer-card flex items-start gap-3"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className={`pitch-icon ${m.color} flex-shrink-0`}>
                <m.Icon className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#1a1a1a] block">{m.title}</span>
                <span className="text-[10px] text-[#5f6368] leading-tight">{m.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
