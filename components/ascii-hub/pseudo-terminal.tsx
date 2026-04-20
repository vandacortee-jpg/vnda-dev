"use client"

import { useState, useRef, useEffect, type KeyboardEvent } from "react"
import { motion } from "framer-motion"

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const COMMANDS: Record<string, string[]> = {
  help: [
    "Comandos disponibles:",
    "  help       - Mostrar este mensaje",
    "  servicios  - Listar módulos de servicio",
    "  inspect    - Inspeccionar el sistema actual",
    "  about      - Acerca de VNDA DEV",
    "  stack      - Mostrar tecnologías",
    "  specs      - Especificaciones del hardware",
    "  clear      - Limpiar terminal",
    "  contacto   - Información de contacto",
    "  ascii      - Mostrar arte ASCII",
  ],
  servicios: [
    "01  SOLUCIONES_WEB      [STATUS: OPERATIONAL]",
    "02  SISTEMAS_GESTIÓN    [MÓDULO_EN_DESARROLLO]",
    "03  PROCESAMIENTO_VISUAL [SISTEMA_BLOQUEADO]",
  ],
  inspect: [
    "Module: VNDA DEV System",
    "Version: 1.0.0",
    "Modules: 3 loaded",
    "Renderer: ASCII Character Engine",
    "Status: OPERATIONAL",
  ],
  about: [
    "VNDA DEV v1.0.0",
    "",
    "Desarrollo web de alto rendimiento",
    "especializado en front-end moderno",
    "con React, Next.js y Tailwind CSS.",
    "",
    "Portafolio comercial programado",
    "para JUNIO_2026.",
    "",
    "Construido con precisión y amor",
    "por la estética terminal.",
  ],
  stack: [
    "Frontend:   Next.js + React",
    "Styling:    Tailwind CSS",
    "Animation:  Framer Motion",
    "Build:      Vite",
    "Font:       Geist Mono / Pixel",
    "Deploy:     Vercel Edge Network",
  ],
  specs: [
    "SYSTEM SPECIFICATIONS:",
    "─────────────────────────────",
    "CPU:        Ryzen 5 5600G",
    "RAM:        16GB DDR4",
    "GPU:        Integrated Vega",
    "Storage:    NVMe SSD",
    "OS:         Linux / Windows",
    "─────────────────────────────",
    "[STATUS: READY]",
  ],
  contacto: [
    "CONTACTO:",
    "─────────────────────────────",
    "Email: contacto@vnda.dev",
    "GitHub: github.com/vandacortee-jpg",
    "Discord: discord.gg/WMmZEvTJxq",
    "─────────────────────────────",
    'Escribe "email <tu@email.com>"',
    "para validar tu dirección.",
  ],
  ascii: [
    "",
    "  ██╗   ██╗███╗   ██╗██████╗  █████╗ ",
    "  ██║   ██║████╗  ██║██╔══██╗██╔══██╗",
    "  ██║   ██║██╔██╗ ██║██║  ██║███████║",
    "  ╚██╗ ██╔╝██║╚██╗██║██║  ██║██╔══██║",
    "   ╚████╔╝ ██║ ╚████║██████╔╝██║  ██║",
    "    ╚═══╝  ╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝",
    "            D E V",
    "",
  ],
}

interface TerminalLine {
  type: "input" | "output" | "success" | "error"
  content: string
}

export function PseudoTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", content: "Bienvenido a la terminal de VNDA DEV." },
    { type: "output", content: "Escriba 'help' para ver los servicios disponibles." },
    { type: "output", content: "" },
  ])
  const [input, setInput] = useState("")
  const [emailValid, setEmailValid] = useState<boolean | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const processCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    const baseLines: TerminalLine[] = [
      ...lines,
      { type: "input", content: `$ ${cmd}` },
    ]

    if (trimmed === "clear") {
      setLines([])
      setInput("")
      setEmailValid(null)
      return
    }

    // Email validation command
    if (trimmed.startsWith("email ")) {
      const email = cmd.trim().substring(6).trim()
      const isValid = EMAIL_REGEX.test(email)
      setEmailValid(isValid)
      
      const newLines: TerminalLine[] = [...baseLines]
      if (isValid) {
        newLines.push({ type: "success", content: `[VALID] Email: ${email}` })
        newLines.push({ type: "output", content: "Formato de email válido." })
      } else {
        newLines.push({ type: "error", content: `[INVALID] Email: ${email}` })
        newLines.push({ type: "output", content: "Formato de email inválido." })
      }
      newLines.push({ type: "output", content: "" })
      setLines(newLines)
      setInput("")
      return
    }

    const newLines: TerminalLine[] = [...baseLines]
    const response = COMMANDS[trimmed]
    if (response) {
      response.forEach((line) => {
        newLines.push({ type: "output", content: line })
      })
    } else if (trimmed === "") {
      // do nothing
    } else {
      newLines.push({ type: "output", content: `comando no encontrado: ${trimmed}` })
      newLines.push({ type: "output", content: "Escriba 'help' para ver los comandos disponibles." })
    }

    newLines.push({ type: "output", content: "" })
    setLines(newLines)
    setInput("")
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      processCommand(input)
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-muted-foreground">{">"}</span>
          <div className="h-[1px] w-12 bg-border" />
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Interactivo
          </span>
        </div>
        <h2 className="font-pixel-line text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-5xl">
          Terminal
        </h2>
        <p className="max-w-prose font-mono text-sm leading-relaxed text-muted-foreground">
          Explora el sistema. Escribe comandos para interactuar con VNDA DEV.
        </p>
      </div>

      <div
        className={`border transition-colors duration-200 ${
          emailValid === true
            ? "border-green-500"
            : emailValid === false
            ? "border-red-500"
            : "border-border"
        }`}
        onClick={() => inputRef.current?.focus()}
        role="application"
        aria-label="Terminal pseudo-interactiva"
      >
        {/* Terminal header */}
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2 sm:gap-2 sm:px-4 sm:py-2.5">
          <div className="h-2 w-2 bg-foreground sm:h-2.5 sm:w-2.5" />
          <div className="h-2 w-2 bg-muted-foreground/50 sm:h-2.5 sm:w-2.5" />
          <div className="h-2 w-2 bg-muted-foreground/30 sm:h-2.5 sm:w-2.5" />
          <span className="ml-1.5 font-mono text-[10px] text-muted-foreground sm:ml-2 sm:text-xs">
            vnda-dev ~ interactive
          </span>
        </div>

        {/* Terminal body */}
        <div
          ref={scrollRef}
          className="h-64 overflow-y-auto bg-secondary/20 p-3 sm:h-80 sm:p-4"
        >
          {lines.map((line, i) => (
            <div
              key={i}
              className={`font-mono text-[10px] leading-relaxed sm:text-xs ${
                line.type === "input"
                  ? "text-foreground"
                  : line.type === "success"
                  ? "text-green-400"
                  : line.type === "error"
                  ? "text-red-400"
                  : "text-muted-foreground"
              }`}
            >
              {line.content || "\u00A0"}
            </div>
          ))}

          {/* Input line */}
          <div className="relative flex items-center font-mono text-[10px] text-foreground sm:text-xs">
            <span className="mr-1">{"$"}</span>
            <span>{input}</span>
            <span className="animate-blink">{"█"}</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="absolute inset-0 h-full w-full cursor-default border-none bg-transparent opacity-0 outline-none"
              aria-label="Entrada de terminal"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
            />
          </div>
        </div>
      </div>
    </motion.section>
  )
}
