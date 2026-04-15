"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <motion.p
              className="text-lg font-bold tracking-[-0.05em] text-white"
              whileHover={{ scale: 1.02 }}
            >
              ORCA
            </motion.p>
            <p className="text-xs text-[--color-muted] mt-1">
              Built for awareness. Not for profit.
            </p>
          </div>

          <div className="flex items-center gap-8 text-xs text-[--color-muted]">
            <a
              href="https://www.whaleresearch.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Center for Whale Research
            </a>
            <a
              href="https://www.worldwildlife.org/species/orca"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WWF
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
