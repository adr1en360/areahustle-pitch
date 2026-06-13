import { motion } from "framer-motion";
import { SlideShell } from "./SlideShell";
import { Users, Landmark, TrendingDown, EyeOff, AlertCircle } from "lucide-react";

/* ── 3D card entrance ── */
const cardZoom = {
  hidden: { opacity: 0, scale: 0.4, y: 40, rotateX: -10 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function SlideProblem() {
  return (
    <SlideShell slideNumber={2} id="problem">
      <div className="flex flex-col justify-center flex-1" style={{ perspective: 1000 }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="pitch-label mb-6"
        >
          The Problem
        </motion.div>

        {/* Two-column pain — Financial Invisibility vs. Literacy & Friction */}
        <div className="grid md:grid-cols-2 gap-6 mb-8" style={{ perspective: 800 }}>
          {/* Financial Invisibility */}
          <motion.div
            custom={0}
            variants={cardZoom}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.4 }}
            className="pitch-float-card pitch-tilt p-6"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="pitch-icon pitch-icon--red mb-3">
              <EyeOff className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">Financial Invisibility</h3>
            <div className="text-sm text-[#5f6368] leading-relaxed">
              <p>Millions of skilled informal workers (artisans, mechanics, handymen) operate in cash with no bank footprint, excluded from micro-lending and tool financing.</p>
            </div>
          </motion.div>

          {/* Literacy & Friction */}
          <motion.div
            custom={1}
            variants={cardZoom}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.4 }}
            className="pitch-float-card pitch-tilt p-6"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="pitch-icon pitch-icon--amber mb-3">
              <AlertCircle className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">Literacy & Friction</h3>
            <div className="text-sm text-[#5f6368] leading-relaxed">
              <p>Traditional gig platforms are text-heavy and complex, creating steep digital-literacy barriers for offline talent.</p>
            </div>
          </motion.div>
        </div>

        {/* Key stats — visual anchors */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-3xl" style={{ perspective: 800 }}>
          {[
            { Icon: Users, stat: "92%", desc: "employed Nigerians are informal", color: "pitch-icon--green" },
            { Icon: Landmark, stat: "1.07%", desc: "of bank credit reaches small enterprises", color: "pitch-icon--red" },
            { Icon: TrendingDown, stat: "$5.17B", desc: "Nigeria gig economy", color: "pitch-icon--amber" },
          ].map(({ Icon, stat, desc, color }, i) => (
            <motion.div
              key={stat}
              custom={i}
              variants={cardZoom}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.4 }}
              className="pitch-layer-card pitch-tilt"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className={`pitch-icon ${color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-lg font-bold text-[#1a1a1a]">{stat}</div>
                <div className="text-xs text-[#5f6368]">{desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
