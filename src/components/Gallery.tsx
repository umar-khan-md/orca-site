"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const images = [
  {
    src: "https://picsum.photos/seed/orca-breach/800/1200",
    alt: "Orca breaching the surface",
    caption: "Breach",
    description: "Full-body aerial display of power",
  },
  {
    src: "https://picsum.photos/seed/orca-pod-hunt/800/1200",
    alt: "Pod swimming together",
    caption: "Pod",
    description: "Family unit in coordinated travel",
  },
  {
    src: "https://picsum.photos/seed/orca-depth/800/1200",
    alt: "Orca in deep ocean",
    caption: "Depth",
    description: "Descent into twilight waters",
  },
  {
    src: "https://picsum.photos/seed/orca-arctic/800/1200",
    alt: "Orca near ice",
    caption: "Arctic",
    description: "Hunting at the frozen frontier",
  },
  {
    src: "https://picsum.photos/seed/orca-dorsal/800/1200",
    alt: "Dorsal fin cutting through water",
    caption: "Silent",
    description: "The unmistakable silhouette",
  },
];

function AccordionItem({
  image,
  index,
  isActive,
  onClick,
}: {
  image: (typeof images)[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      layout
      onClick={onClick}
      className="relative cursor-pointer overflow-hidden rounded-2xl"
      style={{
        flex: isActive ? 4 : 1,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 30 }}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a]/80 via-[#0a0e1a]/20 to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-end p-6">
        <AnimatePresence mode="wait">
          {isActive ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <p className="text-xs text-[--color-accent] font-mono tracking-widest mb-2">
                0{index + 1}
              </p>
              <h3 className="text-3xl font-bold text-white tracking-tight">
                {image.caption}
              </h3>
              <p className="text-sm text-white/60 mt-2">{image.description}</p>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <span
                className="text-white font-bold text-lg"
                style={{ writingMode: "vertical-lr" }}
              >
                {image.caption}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="relative py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-xs text-[--color-accent] font-mono tracking-[0.3em] uppercase mb-4">
            Witness
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-[-0.03em]">
            In their element
          </h2>
        </motion.div>

        {/* Desktop accordion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:flex gap-3 h-[70vh] max-h-[700px]"
        >
          {images.map((image, i) => (
            <AccordionItem
              key={image.caption}
              image={image}
              index={i}
              isActive={i === activeIndex}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </motion.div>

        {/* Mobile stack */}
        <div className="md:hidden grid grid-cols-1 gap-4">
          {images.slice(0, 3).map((image, i) => (
            <motion.div
              key={image.caption}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="relative h-64 rounded-2xl overflow-hidden"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a]/70 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-xs text-[--color-accent] font-mono">0{i + 1}</p>
                <h3 className="text-xl font-bold text-white">{image.caption}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
