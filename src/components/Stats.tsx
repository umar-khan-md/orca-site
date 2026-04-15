"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ value, suffix = "", duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { value: 35, suffix: " mph", label: "Top speed in water" },
  { value: 80, suffix: " yr", label: "Lifespan in the wild" },
  { value: 40, suffix: "+", label: "Distinct pods worldwide" },
  { value: 6, suffix: " tons", label: "Average adult weight" },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Marquee background text */}
      <div className="absolute inset-0 flex items-center pointer-events-none select-none overflow-hidden opacity-[0.03]">
        <div className="animate-marquee whitespace-nowrap text-[12rem] font-bold tracking-[-0.05em]">
          ORCINUS ORCA &middot; ORCINUS ORCA &middot; ORCINUS ORCA &middot; ORCINUS ORCA &middot;&nbsp;
        </div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.12,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative"
            >
              <div className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-sm text-[--color-muted] tracking-wide">
                {stat.label}
              </div>
              {i < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Top and bottom dividers */}
      <div className="absolute top-0 left-6 right-6 md:left-12 md:right-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-6 right-6 md:left-12 md:right-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
