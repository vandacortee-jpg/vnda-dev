export interface TechSection {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  ascii: string
  specs: { label: string; value: string }[]
  commands: string[]
  status?: "active" | "development" | "locked"
  statusText?: string
}

export const techSections: TechSection[] = [
  {
    id: "soluciones-web",
    number: "01",
    title: "SOLUCIONES_WEB",
    subtitle: "Front-End de Alto Rendimiento",
    description:
      "Desarrollo de interfaces web modernas, rápidas y optimizadas. Arquitectura basada en React y Next.js con enfoque en rendimiento y experiencia de usuario. Despliegue oficial y apertura de portafolio comercial programado para JUNIO_2026.",
    ascii: `
    ┌─────────────────────────────┐
    │  FRONTEND ARCHITECTURE       │
    │  ┌─────────┐ ┌─────────┐    │
    │  │ REACT   │ │ NEXT.js │    │
    │  └────┬────┘ └────┬────┘    │
    │       │           │          │
    │  ┌────┴───────────┴────┐    │
    │  │   TAILWIND + MOTION  │    │
    │  └──────────────────────┘    │
    │  ┌──────────────────────┐    │
    │  │   VERCEL EDGE         │    │
    │  │   [STATUS: DEPLOYED]  │    │
    │  └──────────────────────┘    │
    └─────────────────────────────┘`,
    specs: [
      { label: "Lighthouse Score", value: "100" },
      { label: "Load Time", value: "<1s" },
      { label: "Architecture", value: "React/Next.js" },
      { label: "Styling", value: "Tailwind CSS 4" },
    ],
    commands: [
      "$ lighthouse --performance",
      "Performance: 100 | Accessibility: 100",
      "$ next build --analyze",
      "Bundle size: 89KB (gzipped)",
      "$ deploy --region edge",
      "[STATUS: DEPLOYED] All regions active",
    ],
    status: "active",
    statusText: "[STATUS: OPERATIONAL]",
  },
  {
    id: "sistemas-gestion",
    number: "02",
    title: "SISTEMAS_GESTIÓN",
    subtitle: "WordPress / CMS",
    description:
      "Sistemas de gestión de contenido personalizados. Desarrollo de temas y plugins para WordPress con integración de APIs modernas. Módulo actualmente en fase de desarrollo.",
    ascii: `
    ┌─────────────────────────────┐
    │  DATABASE STRUCTURE          │
    │                              │
    │  ┌──────────┐               │
    │  │ wp_posts │               │
    │  │──────────│               │
    │  │ ID       │───┐           │
    │  │ title    │   │           │
    │  │ content  │   │           │
    │  └──────────┘   │           │
    │        │        │           │
    │        ▼        ▼           │
    │  ┌──────────┐ ┌──────────┐  │
    │  │ wp_meta  │ │ wp_terms │  │
    │  │──────────│ │──────────│  │
    │  │ post_id  │ │ term_id  │  │
    │  │ key      │ │ name     │  │
    │  │ value    │ │ slug     │  │
    │  └──────────┘ └──────────┘  │
    │                              │
    │  [CARGANDO: 45%] ████░░░░░  │
    └─────────────────────────────┘`,
    specs: [
      { label: "CMS", value: "WordPress 6.x" },
      { label: "PHP Version", value: "8.2+" },
      { label: "Database", value: "MySQL / MariaDB" },
      { label: "Cache", value: "Redis + OPcache" },
    ],
    commands: [
      "$ wp core version",
      "WordPress 6.5.2 [INSTALLING...]",
      "$ wp plugin list --status=active",
      "[CARGANDO: 45%]",
      "$ wp theme status",
      "[MÓDULO_EN_DESARROLLO]",
    ],
    status: "development",
    statusText: "[MÓDULO_EN_DESARROLLO]",
  },
  {
    id: "procesamiento-visual",
    number: "03",
    title: "PROCESAMIENTO_VISUAL",
    subtitle: "Edición de Video",
    description:
      "Servicios de post-producción y edición de video profesional. Motion graphics, color grading y efectos visuales. Este módulo estará disponible próximamente.",
    ascii: `
    ┌─────────────────────────────┐
    │  VIDEO PROCESSING PIPELINE   │
    │                              │
    │  ████████████████████████   │
    │  ██                    ██   │
    │  ██   ╔══════════╗     ██   │
    │  ██   ║ ▓▓▓▓▓▓▓▓ ║     ██   │
    │  ██   ║ ▓▓▓▓▓▓▓▓ ║     ██   │
    │  ██   ║ ▓▓▓▓▓▓▓▓ ║     ██   │
    │  ██   ╚══════════╝     ██   │
    │  ██  ┌──┬──┬──┬──┬──┐  ██   │
    │  ██  │▒▒│▒▒│▒▒│▒▒│▒▒│  ██   │
    │  ██  └──┴──┴──┴──┴──┘  ██   │
    │  ████████████████████████   │
    │                              │
    │  [SISTEMA_BLOQUEADO] 🔒     │
    │  [PRÓXIMAMENTE]              │
    └─────────────────────────────┘`,
    specs: [
      { label: "Resolution", value: "4K / 8K" },
      { label: "Color Space", value: "DaVinci Wide Gamut" },
      { label: "Codec", value: "ProRes / H.265" },
      { label: "FPS", value: "24 - 120" },
    ],
    commands: [
      "$ video --status",
      "[SISTEMA_BLOQUEADO]",
      "$ ffprobe input.mov",
      "[ACCESS_DENIED]",
      "$ timeline --render",
      "[PRÓXIMAMENTE] Q3 2026",
    ],
    status: "locked",
    statusText: "[SISTEMA_BLOQUEADO]",
  },
]

export const navLinks = [
  ...techSections.map((s) => ({
    id: s.id,
    number: s.number,
    title: s.title,
  })),
  {
    id: "conectar",
    number: "04",
    title: "CONECTAR",
  },
]
