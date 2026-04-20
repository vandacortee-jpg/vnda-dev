"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface MiniTerminalProps {
  commands: string[]
}

export function MiniTerminal({ commands }: MiniTerminalProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>([])
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    if (!isInView) return

    setVisibleLines([])
    let index = 0
    const interval = setInterval(() => {
      if (index < commands.length) {
        const currentLine = commands[index]
        index++
        if (currentLine != null) {
          setVisibleLines((prev) => [...prev, currentLine])
        }
      } else {
        clearInterval(interval)
      }
    }, 200)

    return () => clearInterval(interval)
  }, [isInView, commands])

  return (
    <motion.div
      className="flex h-full flex-col border border-border"
      onViewportEnter={() => setIsInView(true)}
      viewport={{ once: true }}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
        <div className="h-1.5 w-1.5 bg-foreground sm:h-2 sm:w-2" />
        <div className="h-1.5 w-1.5 bg-muted-foreground/50 sm:h-2 sm:w-2" />
        <div className="h-1.5 w-1.5 bg-muted-foreground/30 sm:h-2 sm:w-2" />
        <span className="ml-1.5 font-mono text-[8px] text-muted-foreground sm:ml-2 sm:text-[10px]">
          vnda-dev ~ terminal
        </span>
      </div>

      {/* Terminal body */}
      <div className="flex-1 bg-secondary/20 p-3 sm:p-4">
        <div className="flex flex-col gap-0.5">
          {visibleLines.map((line, i) => (
            <motion.div
              key={`cmd-line-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              className={`font-mono text-[10px] sm:text-xs ${
                typeof line === "string" && line.startsWith("$")
                  ? "text-foreground"
                  : line.includes("[STATUS:") || line.includes("[VALID]")
                  ? "text-green-400"
                  : line.includes("[CARGANDO") || line.includes("[MÓDULO_EN_DESARROLLO]")
                  ? "text-yellow-400"
                  : line.includes("[SISTEMA_BLOQUEADO]") || line.includes("[ACCESS_DENIED]")
                  ? "text-red-400"
                  : "text-muted-foreground"
              }`}
            >
              {line}
            </motion.div>
          ))}
          {visibleLines.length >= commands.length && (
            <div className="mt-1 font-mono text-[10px] text-foreground sm:text-xs">
              {"$ "}
              <span className="animate-blink">{"█"}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
