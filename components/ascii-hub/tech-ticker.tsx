"use client"

import { motion } from "framer-motion"

const TECH_ITEMS = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "Vite",
  "TypeScript",
  "Vercel",
  "Geist Font",
]

export function TechTicker() {
  return (
    <div className="overflow-hidden border-y border-border py-2 sm:py-3" aria-label="Tecnologías utilizadas">
      <motion.div
        className="flex gap-6 whitespace-nowrap sm:gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {[...TECH_ITEMS, ...TECH_ITEMS].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-mono text-[10px] text-muted-foreground sm:text-xs"
          >
            {item}
            <span className="ml-6 text-border sm:ml-8">{"///"}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
