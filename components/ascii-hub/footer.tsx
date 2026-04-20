"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, ArrowUp } from "lucide-react"

// Discord icon component (not available in lucide-react)
function DiscordIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

const ASCII_LOGO = `
 ██╗   ██╗███╗   ██╗██████╗  █████╗ 
 ██║   ██║████╗  ██║██╔══██╗██╔══██╗
 ██║   ██║██╔██╗ ██║██║  ██║███████║
 ╚██╗ ██╔╝██║╚██╗██║██║  ██║██╔══██║
  ╚████╔╝ ██║ ╚████║██████╔╝██║  ██║
   ╚═══╝  ╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝
          D E V`

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com/vandacortee-jpg" },
  { name: "Discord", icon: DiscordIcon, href: "https://discord.gg/WMmZEvTJxq" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer id="conectar" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 sm:gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* ASCII Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 lg:col-span-1"
          >
            <pre
              className="overflow-x-auto font-mono text-[6px] leading-[8px] text-foreground/40 sm:text-[8px] sm:leading-[10px] md:text-[10px] md:leading-[12px]"
              aria-label="VNDA DEV ASCII logo"
              role="img"
            >
              {ASCII_LOGO}
            </pre>
            <p className="mt-4 max-w-xs font-mono text-[10px] leading-relaxed text-muted-foreground sm:text-xs">
              Desarrollo web minimalista construido con precisión.
              Monocromático puro. Código puro.
            </p>
          </motion.div>

          {/* Social Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Conectar
            </span>
            <div className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 py-2 font-mono text-sm text-muted-foreground transition-all duration-200 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <link.icon size={14} />
                  <span>{link.name}</span>
                  <span className="ml-auto opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {"->"}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Meta & Back to top */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div>
              <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Stack Tecnológico
              </span>
              <div className="flex flex-wrap gap-2">
                {["Next.js", "React", "Tailwind", "Framer Motion", "Vercel"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="border border-primary/30 px-2 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-8 flex items-center gap-2 self-start font-mono text-xs text-muted-foreground transition-all duration-200 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none lg:self-end"
              aria-label="Volver arriba"
            >
              <ArrowUp size={12} />
              <span>VOLVER ARRIBA</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <span className="font-mono text-[10px] text-muted-foreground">
            {"// "} VNDA DEV &mdash; {new Date().getFullYear()}
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">
            Construido con precisión. Renderizado en monocromo.
          </span>
        </div>
      </div>
    </footer>
  )
}
