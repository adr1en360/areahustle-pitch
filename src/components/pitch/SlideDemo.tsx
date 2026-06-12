import { motion } from "framer-motion";
import { SlideShell } from "./SlideShell";
import { Play } from "lucide-react";

export function SlideDemo() {
  return (
    <SlideShell slideNumber={10} id="demo">
      <div className="flex flex-col items-center justify-center text-center flex-1" style={{ perspective: 1000 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.3, rotateX: -15 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <div className="flex items-center justify-center gap-6">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="pitch-icon pitch-icon--green"
              style={{ width: 64, height: 64, borderRadius: "50%" }}
            >
              <Play className="w-8 h-8" style={{ marginLeft: 4 }} />
            </motion.div>
            <span className="pitch-display text-7xl sm:text-8xl md:text-9xl lg:text-[12rem]">
              Demo
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="pitch-body text-base sm:text-lg max-w-md mt-10 text-[#5f6368]"
        >
          Live product walkthrough
        </motion.p>
      </div>
    </SlideShell>
  );
}
