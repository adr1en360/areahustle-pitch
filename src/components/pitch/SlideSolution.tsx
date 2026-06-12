import { motion } from "framer-motion";
import { SlideShell } from "./SlideShell";
import { Mic, Phone, CreditCard } from "lucide-react";

const wordReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const wordItem = {
  hidden: { opacity: 0, y: 40, rotateX: -20 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};
const cardZoom3D = {
  hidden: { opacity: 0, scale: 0.2, rotateY: -25, z: -300 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    rotateY: 0,
    z: 0,
    transition: { duration: 0.8, delay: 0.8 + i * 0.15, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const PILLARS = [
  {
    Icon: Mic,
    title: "Voice-to-Intent Posting",
    desc: "Customer speaks a task → AI extracts category, budget, location → task card appears instantly. No forms. No typing.",
    why: "Removes friction for low-literacy users",
    color: "pitch-icon--violet",
  },
  {
    Icon: Phone,
    title: "AI Agent Matching",
    desc: "AI calls hustlers directly by phone to offer jobs and auto-books on voice acceptance. Faster than push notifications.",
    why: "Works on basic phones, no app needed",
    color: "pitch-icon--green",
  },
  {
    Icon: CreditCard,
    title: "Financial Passport",
    desc: "Every completed job builds a verified income record + shareable Creditworthiness Proof Card aligned to CRC data standards.",
    why: "Turns work history into bankable proof",
    color: "pitch-icon--amber",
  },
];

export function SlideSolution() {
  return (
    <SlideShell slideNumber={3} id="solution">
      <div className="flex flex-col justify-center flex-1" style={{ perspective: 1200 }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="pitch-label mb-6"
        >
          The Solution
        </motion.div>

        {/* Word-by-word main statement */}
        <motion.h2
          variants={wordReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.4 }}
          className="pitch-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-w-4xl flex flex-wrap gap-x-3 gap-y-1 mb-4"
          style={{ perspective: 600 }}
        >
          {"Voice-first gig marketplace".split(" ").map((w, i) => (
            <motion.span key={i} variants={wordItem} className="inline-block">{w}</motion.span>
          ))}
          <br className="w-full" />
          {"generating verified".split(" ").map((w, i) => (
            <motion.span key={`b${i}`} variants={wordItem} className="inline-block">{w}</motion.span>
          ))}
          <motion.span variants={wordItem} className="inline-block pitch-accent">work&nbsp;identity.</motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="pitch-body text-base sm:text-lg max-w-2xl mb-4"
        >
          Post a task by speaking. AI matches verified workers. Every completed job builds a bankable financial identity.
        </motion.p>

        {/* "We don't lend" callout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="pitch-float-card px-6 py-4 inline-flex items-center gap-3 mb-10 self-start"
        >
          <span className="text-base font-bold text-[#1a1a1a]">We don&rsquo;t lend.</span>
          <span className="text-base font-bold pitch-accent">We prove they&rsquo;re lendable.</span>
        </motion.div>

        {/* Three pillar cards */}
        <div className="grid md:grid-cols-3 gap-4" style={{ transformStyle: "preserve-3d" }}>
          {PILLARS.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              variants={cardZoom3D}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              className="pitch-float-card pitch-tilt p-5"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className={`pitch-icon ${s.color} mb-3`}>
                <s.Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#1a1a1a] mb-1">{s.title}</h3>
              <p className="text-sm text-[#5f6368] mb-3">{s.desc}</p>
              <div className="text-xs font-semibold text-[#047857] bg-[#ecfdf5] rounded-full px-3 py-1 inline-block">
                {s.why}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
