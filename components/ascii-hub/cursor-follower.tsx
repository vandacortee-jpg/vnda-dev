"use client"

import { useEffect, useState } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

export function CursorFollower() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(true)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 200 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  useEffect(() => {
    // Check if device has hover capability (not mobile)
    const hasHover = window.matchMedia("(hover: hover)").matches
    setIsMobile(!hasHover)
    
    if (!hasHover) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)
    document.documentElement.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [mouseX, mouseY, isVisible])

  // Don't render on mobile devices
  if (isMobile) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{
        x,
        y,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Main glow circle */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(0, 107, 112, 0.4) 0%, rgba(0, 141, 148, 0.15) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      {/* Inner brighter core */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "150px",
          height: "150px",
          background: "radial-gradient(circle, rgba(0, 141, 148, 0.3) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
    </motion.div>
  )
}
