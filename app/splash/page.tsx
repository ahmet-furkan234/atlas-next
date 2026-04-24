"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function SplashPage() {
  const router = useRouter()
  const [phase, setPhase] = useState<"logo" | "tagline" | "bar" | "done">("logo")
  const [progress, setProgress] = useState(0)

  // Phase timeline
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("tagline"), 800)
    const t2 = setTimeout(() => setPhase("bar"), 1400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  // Progress bar fill
  useEffect(() => {
    if (phase !== "bar") return
    let val = 0
    const interval = setInterval(() => {
      val += Math.random() * 18 + 6
      if (val >= 100) {
        val = 100
        clearInterval(interval)
        setPhase("done")
        setTimeout(() => router.push("/welcome"), 400)
      }
      setProgress(Math.min(val, 100))
    }, 120)
    return () => clearInterval(interval)
  }, [phase, router])

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full bg-background overflow-hidden select-none">

      {/* Ambient glow blobs */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        {/* Top-left blue blob */}
        <div
          className="absolute -top-32 -left-32 w-72 h-72 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, oklch(0.7 0.2 250), transparent 70%)" }}
        />
        {/* Bottom-right purple blob */}
        <div
          className="absolute -bottom-32 -right-24 w-80 h-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, oklch(0.7 0.2 300), transparent 70%)" }}
        />
        {/* Center green accent */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, oklch(0.75 0.22 145), transparent 70%)" }}
        />
      </div>

      {/* Grid dot texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle, oklch(0.9 0 0) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-8">

        {/* Logo mark */}
        <div
          className="transition-all duration-700"
          style={{
            opacity: phase === "logo" ? 0 : 1,
            transform: phase === "logo" ? "scale(0.7) translateY(12px)" : "scale(1) translateY(0)",
          }}
        >
          <div className="relative flex items-center justify-center w-24 h-24">
            {/* Outer ring */}
            <div
              className="absolute inset-0 rounded-[32px] border border-neon-blue/30"
              style={{ boxShadow: "0 0 32px oklch(0.7 0.2 250 / 0.25), inset 0 0 24px oklch(0.7 0.2 250 / 0.06)" }}
            />
            {/* Inner bg */}
            <div
              className="absolute inset-[3px] rounded-[28px]"
              style={{ background: "oklch(0.7 0.2 250 / 0.1)" }}
            />
            {/* Letter */}
            <span
              className="relative text-4xl font-black tracking-tighter"
              style={{ color: "oklch(0.7 0.2 250)", textShadow: "0 0 24px oklch(0.7 0.2 250 / 0.7)" }}
            >
              A
            </span>
            {/* Corner accents */}
            <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-neon-blue opacity-70" />
            <div className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-neon-purple opacity-70" />
          </div>
        </div>

        {/* App name + tagline */}
        <div
          className="flex flex-col items-center gap-2 transition-all duration-500"
          style={{
            opacity: phase === "logo" || phase === "tagline" ? (phase === "tagline" ? 0 : 0) : 1,
            transform: phase === "logo" || phase === "tagline" ? "translateY(8px)" : "translateY(0)",
          }}
        >
          <h1
            className="text-3xl font-black tracking-tight text-foreground"
            style={{ letterSpacing: "-0.04em" }}
          >
            Atlas
          </h1>
          <p className="text-sm text-muted-foreground font-medium tracking-wide">
            Hedefine en kisa yol
          </p>
        </div>

        {/* Loading bar */}
        <div
          className="w-48 flex flex-col items-center gap-2 transition-all duration-500"
          style={{
            opacity: phase === "bar" || phase === "done" ? 1 : 0,
            transform: phase === "bar" || phase === "done" ? "translateY(0)" : "translateY(6px)",
          }}
        >
          <div className="w-full h-[3px] rounded-full bg-border/50 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-150 ease-out"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, oklch(0.7 0.2 250), oklch(0.75 0.22 145))",
                boxShadow: "0 0 8px oklch(0.7 0.2 250 / 0.6)",
              }}
            />
          </div>
          <span className="text-xs text-muted-foreground/60 font-medium tabular-nums">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Bottom version tag */}
      <div className="absolute bottom-10 z-10">
        <span className="text-xs text-muted-foreground/40 tracking-widest uppercase font-medium">
          v1.0.0
        </span>
      </div>
    </div>
  )
}
