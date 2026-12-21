"use client"

import { ReactNode, useEffect, useRef, useState } from "react"

// third-party
import { cn } from "cn"

export type WaylineAnimationVariant =
  "up" | "down" | "left" | "right" | "scale" | "fade"

export interface WaylineAnimationProps {
  children: ReactNode
  variant?: WaylineAnimationVariant
  delay?: number
  duration?: number
  immediate?: boolean
  className?: string
}

const HIDDEN_TRANSFORMS: Record<WaylineAnimationVariant, string> = {
  up: "translate3d(0, 22px, 0)",
  down: "translate3d(0, -22px, 0)",
  left: "translate3d(-24px, 0, 0)",
  right: "translate3d(24px, 0, 0)",
  scale: "scale3d(0.96, 0.96, 1)",
  fade: "translate3d(0, 0, 0)",
}

export function WaylineAnimation({
  children,
  variant = "up",
  delay = 0,
  duration = 700,
  immediate = false,
  className,
}: WaylineAnimationProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }

    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <div
      ref={ref}
      className={cn(
        "motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none",
        className
      )}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0) scale3d(1, 1, 1)"
          : HIDDEN_TRANSFORMS[variant],
        transitionProperty: "opacity, transform",
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: visible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  )
}
