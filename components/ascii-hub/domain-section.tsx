"use client"

import { useEffect, useCallback } from "react"
import type { TechSection } from "@/lib/sections-data"
import { motion } from "framer-motion"
import { SpecTable } from "./spec-table"
import { MiniTerminal } from "./mini-terminal"

interface DomainSectionProps {
  section: TechSection
  index: number
}

export function DomainSection({ section, index }: DomainSectionProps) {
  const isEven = index % 2 === 0
  
  const getStatusColor = () => {
    switch (section.status) {
      case "active":
        return "text-green-400"
      case "development":
        return "text-yellow-400"
      case "locked":
        return "text-red-400"
      default:
        return "text-muted-foreground"
    }
  }

  const getStatusBg = () => {
    switch (section.status) {
      case "active":
        return "border-green-400/30"
      case "development":
        return "border-yellow-400/30"
      case "locked":
        return "border-red-400/30"
      default:
        return "border-border"
    }
  }

  // Escape key handler for accessibility
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      // Close any open details/accordions
      const details = document.querySelectorAll("details[open]")
      details.forEach((detail) => {
        ;(detail as HTMLDetailsElement).open = false
      })
    }
  }, [])

  useEffect(() => {
    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [handleEscape])

  return (
    <section id={section.id} className="relative border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div
          className={`grid items-start gap-8 sm:gap-12 lg:grid-cols-2 ${
            isEven ? "" : "lg:[&>*:first-child]:order-2"
          }`}
        >
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-muted-foreground">
                  {section.number}
                </span>
                <div className="h-[1px] w-12 bg-border" />
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {section.subtitle}
                </span>
              </div>

              <div className="flex min-w-0 flex-col gap-2 sm:gap-3">
                <h2 className="font-pixel-line text-2xl font-bold tracking-tight break-words text-foreground [overflow-wrap:anywhere] sm:text-3xl md:text-5xl">
                  {section.title}
                </h2>
                {section.statusText && (
                  <span
                    className={`w-fit shrink-0 font-mono text-[10px] sm:text-xs ${getStatusColor()}`}
                  >
                    {section.statusText}
                  </span>
                )}
              </div>

              <p className="max-w-prose font-mono text-sm leading-relaxed text-muted-foreground">
                {section.description}
              </p>
            </div>

            <SpecTable specs={section.specs} />
          </motion.div>

          {/* ASCII / Terminal Side */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 100 }}
            className="flex flex-col gap-6"
          >
            {/* ASCII Art Box */}
            <div className={`border bg-secondary/30 p-3 sm:p-4 ${getStatusBg()}`}>
              <div className="mb-2 flex items-center gap-1.5 sm:gap-2">
                <div className={`h-1.5 w-1.5 sm:h-2 sm:w-2 ${section.status === "active" ? "bg-green-400" : section.status === "development" ? "bg-yellow-400" : "bg-red-400"}`} />
                <div className="h-1.5 w-1.5 bg-muted-foreground/50 sm:h-2 sm:w-2" />
                <div className="h-1.5 w-1.5 bg-muted-foreground/30 sm:h-2 sm:w-2" />
                <span className="ml-1.5 font-mono text-[8px] text-muted-foreground sm:ml-2 sm:text-[10px]">
                  {section.id}.module
                </span>
              </div>
              <pre
                className="overflow-x-auto font-mono text-[7px] leading-relaxed text-foreground/70 sm:text-[9px] md:text-[11px]"
                aria-label={`Diagrama ASCII para ${section.title}`}
                role="img"
              >
                {section.ascii}
              </pre>
            </div>

            {/* Mini Terminal */}
            <MiniTerminal commands={section.commands} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
