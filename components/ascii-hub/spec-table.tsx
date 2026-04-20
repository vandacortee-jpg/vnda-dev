"use client"

import { motion } from "framer-motion"

interface SpecTableProps {
  specs: { label: string; value: string }[]
}

export function SpecTable({ specs }: SpecTableProps) {
  return (
    <div className="border border-border">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
        <div className="h-1 w-1 bg-foreground sm:h-1.5 sm:w-1.5" />
        <span className="font-mono text-[8px] uppercase tracking-wider text-muted-foreground sm:text-[10px]">
          Especificaciones
        </span>
      </div>
      <div className="divide-y divide-border">
        {specs.map((spec, i) => (
          <motion.div
            key={spec.label}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="flex items-center justify-between gap-2 px-3 py-2 transition-colors duration-200 hover:bg-secondary/50 sm:px-4 sm:py-2.5"
          >
            <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
              {spec.label}
            </span>
            <span className="font-mono text-[10px] text-foreground sm:text-xs">
              {spec.value}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
