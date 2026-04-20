"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { motion } from "framer-motion"

const ASCII_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+=-~^"

function useAsciiFrame(rows: number, cols: number, enabled: boolean) {
  const [frame, setFrame] = useState("")
  const rafRef = useRef<number>(0)
  const lastTimeRef = useRef<number>(0)

  const generateFrame = useCallback(() => {
    let result = ""
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const distFromCenter = Math.abs(c - cols / 2) / (cols / 2)
        const vertDist = Math.abs(r - rows / 2) / (rows / 2)
        const dist = Math.sqrt(distFromCenter ** 2 + vertDist ** 2)
        if (Math.random() > dist * 0.7) {
          result += ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)]
        } else {
          result += " "
        }
      }
      if (r < rows - 1) result += "\n"
    }
    return result
  }, [rows, cols])

  useEffect(() => {
    if (!enabled) {
      setFrame(generateFrame())
      return
    }

    const animate = (time: number) => {
      if (time - lastTimeRef.current > 120) {
        lastTimeRef.current = time
        setFrame(generateFrame())
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [enabled, generateFrame])

  return frame
}

export function HeroSection() {
  const [motionEnabled, setMotionEnabled] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setMotionEnabled(!mq.matches)
    const handler = (e: MediaQueryListEvent) => setMotionEnabled(!e.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  const asciiFrame = useAsciiFrame(30, 80, motionEnabled)

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      {/* Scanline overlay */}
      {motionEnabled && (
        <div
          className="animate-scanline pointer-events-none absolute inset-0 z-10 h-[2px] w-full bg-foreground/5"
          aria-hidden="true"
        />
      )}

      {/* ASCII Background */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.10]"
        aria-hidden="true"
      >
        <pre className="font-mono text-sm leading-[18px] text-foreground lg:text-base lg:leading-[22px]">
          {asciiFrame}
        </pre>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex max-w-4xl flex-col items-start gap-8 text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col items-start gap-6"
        >
          <div className="inline-flex items-center gap-2 border border-primary/50 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="inline-block h-1.5 w-1.5 bg-primary" />
            <span>DESARROLLO WEB DE ALTO RENDIMIENTO</span>
          </div>

          <h1 className="font-pixel-line text-3xl font-bold leading-none tracking-tight text-foreground text-balance sm:text-5xl md:text-7xl lg:text-9xl">
            Lógica Pura.
            <br />
            <span className="text-muted-foreground">Forma Refinada.</span>
          </h1>

          <p className="max-w-prose font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
            Desarrollo front-end de alto rendimiento especializado en 
            React y Next.js. Tres módulos de servicios especializados 
            en la intersección del código y la estética.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col items-start gap-4 sm:flex-row"
        >
          <a
            href="#soluciones-web"
            className="group flex items-center gap-2 border border-primary bg-primary px-6 py-3 font-mono text-sm text-primary-foreground transition-all duration-200 hover:bg-transparent hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            Explorar Módulos
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              {"->"}
            </span>
          </a>
          <a
            href="https://github.com/vandacortee-jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-border px-6 py-3 font-mono text-sm text-muted-foreground transition-all duration-200 hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            Ver GitHub
          </a>
        </motion.div>

        {/* Animated ASCII art display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-6 w-full max-w-lg border border-border bg-secondary/50 p-3 sm:mt-8 sm:p-4"
          role="img"
          aria-label="Animación ASCII representando una interfaz de terminal"
        >
          <div className="mb-2 flex items-center gap-1.5 sm:gap-2">
            <div className="h-1.5 w-1.5 bg-muted-foreground sm:h-2 sm:w-2" />
            <div className="h-1.5 w-1.5 bg-muted-foreground/50 sm:h-2 sm:w-2" />
            <div className="h-1.5 w-1.5 bg-muted-foreground/30 sm:h-2 sm:w-2" />
            <span className="ml-1.5 font-mono text-[8px] text-muted-foreground sm:ml-2 sm:text-[10px]">
              vnda-dev ~ v1.0.0
            </span>
          </div>
          <pre className="overflow-x-auto font-mono text-[8px] leading-relaxed text-foreground/80 sm:text-[10px] md:text-xs">
{`> initializing vnda_dev_system...
> loading 3 service modules...
> font: GeistPixel loaded [OK]
> palette: #000 #FFF [MONOCHROME]
> animation_engine: 60fps target
> status: OPERATIONAL
> _`}
            <span className="animate-blink">{"█"}</span>
          </pre>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Desplazar para Explorar
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="h-4 w-[1px] bg-muted-foreground"
        />
      </motion.div>
    </section>
  )
}
