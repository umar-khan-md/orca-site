"use client";

import { motion } from "framer-motion";

const sentence = "Apex of the Ocean";
const letterVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.8 + i * 0.04,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

function FloatingParticle({ delay, x, size }: { delay: number; x: string; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-[--color-accent]"
      style={{
        width: size,
        height: size,
        left: x,
        bottom: "-10%",
        opacity: 0,
      }}
      animate={{
        y: [0, -800],
        opacity: [0, 0.4, 0.2, 0],
      }}
      transition={{
        duration: 8 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-end overflow-hidden">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="mesh-blob absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="mesh-blob-delayed absolute bottom-[-30%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-blue-950/40 blur-[150px]" />
        <div className="mesh-blob absolute top-[40%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-teal-900/15 blur-[100px]" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingParticle delay={0} x="10%" size={3} />
        <FloatingParticle delay={2} x="25%" size={2} />
        <FloatingParticle delay={4} x="50%" size={4} />
        <FloatingParticle delay={1} x="70%" size={2} />
        <FloatingParticle delay={3} x="85%" size={3} />
        <FloatingParticle delay={5} x="40%" size={2} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pb-20 md:pb-32 w-full">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12 items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[--color-accent] text-sm tracking-[0.3em] uppercase mb-6 font-mono"
            >
              Orcinus orca
            </motion.p>

            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-[-0.04em] leading-[0.85] text-white">
              {sentence.split("").map((char, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block"
                  style={{ marginRight: char === " " ? "0.25em" : 0 }}
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 text-lg md:text-xl text-[--color-muted] max-w-[50ch] leading-relaxed"
            >
              The ocean's most intelligent predator. A social architect.
              A hunter that has never harmed a human in the wild.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="hidden md:flex flex-col items-end gap-4 text-right"
          >
            <div className="text-xs text-[--color-muted] tracking-widest uppercase">
              Scroll to explore
            </div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-16 bg-gradient-to-b from-[--color-accent] to-transparent"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[--color-background] to-transparent" />
    </section>
  );
}
