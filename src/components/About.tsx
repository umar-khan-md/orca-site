"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const facts = [
  {
    title: "Social Architects",
    description:
      "Orcas live in tight-knit matriarchal pods led by the oldest female. Each pod develops its own unique dialect, hunting techniques, and cultural traditions passed down through generations.",
  },
  {
    title: "Cognitive Titans",
    description:
      "With the second-largest brain of any ocean creature, orcas demonstrate self-awareness, complex problem solving, and emotional depth rivalling that of great apes.",
  },
  {
    title: "Precision Hunters",
    description:
      "Different orca ecotypes specialize in distinct prey. Resident pods feast on salmon. Transients hunt marine mammals. Offshore pods target sharks. Each strategy refined over millennia.",
  },
];

function FactCard({ fact, index }: { fact: (typeof facts)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : {}
      }
      transition={{
        delay: index * 0.15,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative"
    >
      <div className="absolute -left-4 md:-left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[--color-accent]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="text-xs text-[--color-accent] font-mono tracking-widest mb-4">
        0{index + 1}
      </div>
      <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-4">
        {fact.title}
      </h3>
      <p className="text-[--color-muted] leading-relaxed max-w-[55ch]">
        {fact.description}
      </p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 md:gap-24">
          {/* Left column - sticky label */}
          <div ref={ref} className="md:sticky md:top-32 md:self-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs text-[--color-accent] font-mono tracking-[0.3em] uppercase mb-4">
                Understanding
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-[-0.03em] leading-[1.1]">
                Beyond the
                <br />
                black & white
              </h2>
              <div className="mt-6 w-16 h-px bg-[--color-accent]/40" />
            </motion.div>
          </div>

          {/* Right column - facts */}
          <div className="flex flex-col gap-16 md:gap-20">
            {facts.map((fact, i) => (
              <FactCard key={fact.title} fact={fact} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
