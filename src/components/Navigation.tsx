"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Navigation() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.9]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 0.1]);

  return (
    <motion.nav
      style={{
        backgroundColor: `rgba(10, 14, 26, ${bgOpacity.get()})`,
        borderBottomColor: `rgba(255, 255, 255, ${borderOpacity.get()})`,
      }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-transparent backdrop-blur-md"
    >
      <motion.div
        style={{ backgroundColor: `rgba(10, 14, 26, var(--nav-bg))` }}
        className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between"
      >
        <motion.a
          href="#"
          className="text-lg font-bold tracking-[-0.05em] text-white"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          ORCA
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {["About", "Gallery", "Protect"].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-[--color-muted] hover:text-white transition-colors duration-300 tracking-wide uppercase"
              whileHover={{ y: -1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
}
