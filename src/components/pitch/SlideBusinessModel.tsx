import { motion } from "framer-motion";
import { SlideShell } from "./SlideShell";
import { Percent, BadgeCheck, Database, Building2 } from "lucide-react";

const cardZoom3D = {
  hidden: { opacity: 0, scale: 0.15, rotateX: -20, rotateY: -10, z: -400 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    z: 0,
    transition: { duration: 0.85, delay: 0.3 + i * 0.18, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const STREAMS = [
  {
    Icon: Percent,
    title: "Transaction Commission",
    pricing: "3\u20135%",
    desc: "Fee on every completed job paid through escrow. Revenue from Day 1 — the same way any marketplace makes money.",
    when: "Day 1",
    color: "pitch-icon--green",
    primary: true,
  },
  {
    Icon: BadgeCheck,
    title: "Premium Hustler Badge",
    pricing: "\u20a62,500/mo",
    desc: "Priority matching + verified badge. Professional hustlers pay for higher visibility and advanced analytics.",
    when: "Month 3+",
    color: "pitch-icon--amber",
    primary: false,
  },
  {
    Icon: Database,
    title: "Credit Data Licensing",
    pricing: "Per-query",
    desc: "MFBs & credit bureaus pay for anonymised verified work data packages — only with hustler consent.",
    when: "Year 1+",
    color: "pitch-icon--blue",
    primary: false,
  },
  {
    Icon: Building2,
    title: "B2B Lead Generation",
    pricing: "Per-lead",
    desc: "Estate management companies pay for verified hustler recommendations for their communities.",
    when: "Future",
    color: "pitch-icon--violet",
    primary: false,
  },
];

export function SlideBusinessModel() {
  return (
    <SlideShell slideNumber={6} id="business-model">
      <div className="flex flex-col justify-center flex-1" style={{ perspective: 1200 }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="pitch-label mb-4"
        >
          Business Model
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="pitch-display text-3xl sm:text-5xl md:text-5xl max-w-3xl mb-3"
        >
          Marketplace first. <span className="pitch-accent">Data at scale.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="pitch-body text-base max-w-xl mb-10"
        >
          Commission from day one. Credit data licensing unlocks at scale.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" style={{ transformStyle: "preserve-3d" }}>
          {STREAMS.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              variants={cardZoom3D}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.4 }}
              className="pitch-float-card pitch-tilt p-5"
              style={{
                transformStyle: "preserve-3d",
                borderTop: s.primary ? "3px solid #059669" : undefined,
              }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                boxShadow: "0 16px 48px rgba(5, 150, 105, 0.15)",
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`pitch-icon ${s.color}`}>
                  <s.Icon className="w-4 h-4" />
                </div>
                <span
                  className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full"
                  style={{
                    background: s.primary ? "#059669" : "#f1f3f4",
                    color: s.primary ? "#ffffff" : "#5f6368",
                  }}
                >
                  {s.when}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#1a1a1a] mb-1">{s.title}</h3>
              <div className="text-xl font-bold pitch-accent mb-3">{s.pricing}</div>
              <p className="text-xs text-[#5f6368] leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
