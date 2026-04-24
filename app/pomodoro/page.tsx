"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { Play, Pause, RotateCcw, ChevronLeft, Volume2, VolumeX, ChevronDown, ChevronUp, Clock, Coffee, Zap, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"
import { usePomodoroTemplates, type PomodoroTemplate } from "@/hooks/use-pomodoro-templates"

type Phase = "focus" | "shortBreak" | "longBreak"

const phaseConfig: Record<Phase, {
  label: string
  color: string
  stroke: string
  bg: string
  border: string
  glow: string
}> = {
  focus: {
    label: "Odak Zamani",
    color: "text-neon-blue",
    stroke: "stroke-neon-blue",
    bg: "bg-neon-blue/10",
    border: "border-neon-blue/30",
    glow: "drop-shadow-[0_0_24px_oklch(0.7_0.2_250)]",
  },
  shortBreak: {
    label: "Kisa Mola",
    color: "text-neon-green",
    stroke: "stroke-neon-green",
    bg: "bg-neon-green/10",
    border: "border-neon-green/30",
    glow: "drop-shadow-[0_0_24px_oklch(0.75_0.22_145)]",
  },
  longBreak: {
    label: "Uzun Mola",
    color: "text-neon-purple",
    stroke: "stroke-neon-purple",
    bg: "bg-neon-purple/10",
    border: "border-neon-purple/30",
    glow: "drop-shadow-[0_0_24px_oklch(0.7_0.2_300)]",
  },
}

const accentCycle = ["neon-blue", "neon-green", "neon-purple", "neon-pink"]
const colorMap: Record<string, { text: string; bg: string; border: string; dot: string }> = {
  "neon-blue":   { text: "text-neon-blue",   bg: "bg-neon-blue/12",   border: "border-neon-blue/40",   dot: "bg-neon-blue" },
  "neon-green":  { text: "text-neon-green",  bg: "bg-neon-green/12",  border: "border-neon-green/40",  dot: "bg-neon-green" },
  "neon-purple": { text: "text-neon-purple", bg: "bg-neon-purple/12", border: "border-neon-purple/40", dot: "bg-neon-purple" },
  "neon-pink":   { text: "text-neon-pink",   bg: "bg-neon-pink/12",   border: "border-neon-pink/40",   dot: "bg-neon-pink" },
}

// --- Template Selector Dropdown ---
function TemplateSelector({
  templates,
  activeId,
  onSelect,
  onDelete,
}: {
  templates: PomodoroTemplate[]
  activeId: string
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const activeTemplate = templates.find(t => t.id === activeId) ?? templates[0]
  const activeIndex = templates.findIndex(t => t.id === activeId)
  const activeAccent = accentCycle[activeIndex % accentCycle.length]
  const ac = colorMap[activeAccent]

  return (
    <div className="w-full px-4">
      {/* Trigger Row */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(v => !v)}
          className={`flex-1 flex items-center justify-between px-4 py-3 rounded-2xl border transition-all ${
            open ? `${ac.bg} ${ac.border}` : "bg-card border-border/50 hover:border-border"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${ac.dot}`} />
            <div className="text-left">
              <p className={`text-sm font-bold leading-tight ${ac.text}`}>{activeTemplate.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {activeTemplate.focusDuration} dk odak · {activeTemplate.shortBreakDuration}/{activeTemplate.longBreakDuration} dk mola
              </p>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>

        <Link
          href="/pomodoro/new"
          className="flex-shrink-0 p-3 rounded-2xl bg-neon-blue/12 border border-neon-blue/30 hover:bg-neon-blue/20 transition-colors"
          aria-label="Yeni seans olustur"
        >
          <Plus className="w-4 h-4 text-neon-blue" />
        </Link>
      </div>

      {/* Dropdown List */}
      {open && (
        <div className="mt-2 rounded-2xl border border-border/50 bg-card overflow-hidden">
          {templates.map((t, i) => {
            const accent = accentCycle[i % accentCycle.length]
            const c = colorMap[accent]
            const isActive = t.id === activeId

            return (
              <div
                key={t.id}
                className={`group flex items-center justify-between px-4 py-3.5 cursor-pointer transition-colors border-b border-border/30 last:border-0 ${
                  isActive ? `${c.bg}` : "hover:bg-secondary/40"
                }`}
                onClick={() => { onSelect(t.id); setOpen(false) }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isActive ? c.dot : "bg-muted-foreground/30"}`} />
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold truncate ${isActive ? c.text : "text-foreground"}`}>
                      {t.name}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Zap className="w-3 h-3" />{t.focusDuration} dk
                      </span>
                      <span className="text-muted-foreground/40 text-xs">·</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Coffee className="w-3 h-3" />{t.shortBreakDuration}/{t.longBreakDuration} dk
                      </span>
                      <span className="text-muted-foreground/40 text-xs">·</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <RotateCcw className="w-3 h-3" />x{t.longBreakFrequency}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                  {isActive && (
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${c.bg} ${c.text} border ${c.border}`}>
                      Aktif
                    </span>
                  )}
                  {!t.id.startsWith("default") && (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); onDelete(t.id) }}
                      className="p-1.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-500/20 transition-all"
                      aria-label="Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-red-400" />
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// --- Main Page ---
export default function PomodoroPage() {
  const { templates, activeTemplate, activeId, selectTemplate, deleteTemplate, mounted } = usePomodoroTemplates()
  const t = activeTemplate

  const [phase, setPhase] = useState<Phase>("focus")
  const [pomodoroIndex, setPomodoroIndex] = useState(1)
  const [timeLeft, setTimeLeft] = useState(t.focusDuration * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [infoExpanded, setInfoExpanded] = useState(false)
  const [completedTotal, setCompletedTotal] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Reset timer when template changes
  useEffect(() => {
    setIsRunning(false)
    setPhase("focus")
    setPomodoroIndex(1)
    setTimeLeft(t.focusDuration * 60)
  }, [t.id, t.focusDuration])

  const phaseDuration =
    phase === "focus" ? t.focusDuration * 60 :
    phase === "shortBreak" ? t.shortBreakDuration * 60 :
    t.longBreakDuration * 60

  const cfg = phaseConfig[phase]
  const progress = 1 - timeLeft / phaseDuration
  const R = 130
  const circumference = 2 * Math.PI * R

  const isLongBreakNext = phase === "focus" && pomodoroIndex % t.longBreakFrequency === 0
  const nextPhaseLabel = isLongBreakNext ? "Uzun Mola" : phase === "focus" ? "Kisa Mola" : "Odak Zamani"

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0")
    const s = (seconds % 60).toString().padStart(2, "0")
    return `${m}:${s}`
  }

  const playBeep = useCallback(() => {
    if (!soundEnabled || typeof window === "undefined") return
    try {
      const ctx = new (window.AudioContext || (window as never as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      osc.type = "sine"
      gain.gain.setValueAtTime(0.25, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
      osc.start()
      osc.stop(ctx.currentTime + 0.6)
    } catch {}
  }, [soundEnabled])

  const handlePhaseComplete = useCallback(() => {
    playBeep()
    setIsRunning(false)
    if (phase === "focus") {
      const newCompleted = completedTotal + 1
      setCompletedTotal(newCompleted)
      if (pomodoroIndex % t.longBreakFrequency === 0) {
        setPhase("longBreak")
        setTimeLeft(t.longBreakDuration * 60)
      } else {
        setPhase("shortBreak")
        setTimeLeft(t.shortBreakDuration * 60)
      }
    } else {
      if (phase === "longBreak") setPomodoroIndex(1)
      else setPomodoroIndex(prev => prev + 1)
      setPhase("focus")
      setTimeLeft(t.focusDuration * 60)
    }
  }, [phase, pomodoroIndex, completedTotal, t, playBeep])

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => setTimeLeft(p => p - 1), 1000)
    } else if (timeLeft === 0 && isRunning) {
      handlePhaseComplete()
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isRunning, timeLeft, handlePhaseComplete])

  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(phaseDuration)
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-background pb-28 flex flex-col">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/study" className="p-2 rounded-full bg-card hover:bg-secondary transition-colors">
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </Link>
          <h1 className="text-base font-bold text-foreground tracking-tight">{t.name}</h1>
          <button
            type="button"
            onClick={() => setSoundEnabled(v => !v)}
            className="p-2 rounded-full bg-card hover:bg-secondary transition-colors"
          >
            {soundEnabled
              ? <Volume2 className="h-5 w-5 text-neon-green" />
              : <VolumeX className="h-5 w-5 text-muted-foreground" />}
          </button>
        </div>
      </header>

      <div className="flex flex-col items-center pt-5 gap-5">

        {/* Template Selector */}
        <TemplateSelector
          templates={templates}
          activeId={activeId}
          onSelect={selectTemplate}
          onDelete={deleteTemplate}
        />

        {/* Divider */}
        <div className="w-full px-4">
          <div className="h-px bg-border/50" />
        </div>

        {/* Phase Label + Cycle Indicator */}
        <div className="flex flex-col items-center gap-2 w-full">
          <div className={`px-5 py-2 rounded-full border ${cfg.bg} ${cfg.border}`}>
            <span className={`text-sm font-bold ${cfg.color}`}>{cfg.label}</span>
          </div>
          <span className="text-sm font-semibold text-muted-foreground tracking-wide">
            Pomodoro <span className="text-foreground font-bold">{pomodoroIndex}</span>
            {" / "}
            <span className="text-foreground font-bold">{t.longBreakFrequency}</span>
          </span>
        </div>

        {/* Timer Ring */}
        <div className="relative flex items-center justify-center">
          <div className={`absolute w-56 h-56 rounded-full blur-3xl opacity-20 ${cfg.bg}`} />
          <svg width="300" height="300" viewBox="0 0 300 300" className="transform -rotate-90">
            <circle cx="150" cy="150" r={R} fill="none" stroke="currentColor" strokeWidth="6" className="text-secondary" />
            <circle
              cx="150" cy="150" r={R}
              fill="none" strokeWidth="8" strokeLinecap="round"
              className={`${cfg.stroke} transition-all duration-1000 ease-linear ${cfg.glow}`}
              style={{ strokeDasharray: circumference, strokeDashoffset: circumference * (1 - progress) }}
            />
            <circle cx="150" cy="150" r={R - 12} fill="none" strokeWidth="1" className={`${cfg.stroke} opacity-15`} />
          </svg>
          <div className="absolute flex flex-col items-center justify-center select-none">
            <span className={`text-6xl font-black font-mono tracking-tight ${cfg.color} ${cfg.glow}`}>
              {formatTime(timeLeft)}
            </span>
            <span className="text-xs text-muted-foreground mt-2 font-medium">
              {Math.round(progress * 100)}% tamamlandi
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-5">
          <button
            type="button" onClick={handleReset}
            className="w-14 h-14 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-all active:scale-95"
          >
            <RotateCcw className="h-5 w-5 text-muted-foreground" />
          </button>
          <button
            type="button" onClick={() => setIsRunning(v => !v)}
            className={`w-20 h-20 rounded-full border-2 flex items-center justify-center transition-all active:scale-95 ${cfg.bg} ${cfg.border} ${cfg.glow}`}
          >
            {isRunning
              ? <Pause className={`h-9 w-9 ${cfg.color}`} />
              : <Play className={`h-9 w-9 ${cfg.color} ml-1`} />}
          </button>
          <div className="w-14 h-14 opacity-0 pointer-events-none" />
        </div>

        {/* Next hint */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50">
          <Coffee className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Sonraki: <span className="text-foreground font-semibold">{nextPhaseLabel}</span>
            {phase === "focus" && (
              <span className="text-muted-foreground">
                {" "}({isLongBreakNext ? `${t.longBreakDuration} dk` : `${t.shortBreakDuration} dk`})
              </span>
            )}
          </span>
        </div>

        {/* Cycle dots */}
        <div className="flex items-center gap-3">
          {Array.from({ length: t.longBreakFrequency }).map((_, i) => {
            const isDone = phase === "focus" ? i < pomodoroIndex - 1 : false
            const isCurrent = i === pomodoroIndex - 1 && phase === "focus"
            return (
              <div key={i} className={`rounded-full transition-all duration-300 ${
                isDone ? `w-3 h-3 ${cfg.bg.replace("/10", "/30")} border ${cfg.border}`
                : isCurrent ? `w-4 h-4 ${cfg.bg} border-2 ${cfg.border} ${cfg.glow}`
                : "w-3 h-3 bg-secondary border border-border"
              }`} />
            )
          })}
          <Zap className="w-4 h-4 text-muted-foreground/50 ml-1" />
        </div>

        {/* Collapsible Info Card */}
        <div className="w-full px-4">
          <div className="rounded-3xl border border-border/50 bg-card overflow-hidden">
            <button
              type="button"
              onClick={() => setInfoExpanded(v => !v)}
              className="w-full flex items-center justify-between px-5 py-4 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-semibold text-foreground">Seans Detaylari</span>
              </div>
              {infoExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </button>
            {infoExpanded && (
              <div className="px-5 pb-5 space-y-3 border-t border-border/30">
                <InfoRow icon={<Zap className="w-4 h-4 text-neon-blue" />} label="Odak Suresi" value={`${t.focusDuration} dakika`} color="text-neon-blue" />
                <InfoRow icon={<Coffee className="w-4 h-4 text-neon-green" />} label="Kisa Mola" value={`${t.shortBreakDuration} dakika`} color="text-neon-green" />
                <InfoRow icon={<Coffee className="w-4 h-4 text-neon-purple" />} label="Uzun Mola" value={`${t.longBreakDuration} dakika`} color="text-neon-purple" />
                <InfoRow icon={<RotateCcw className="w-4 h-4 text-muted-foreground" />} label="Uzun Mola Sikligi" value={`Her ${t.longBreakFrequency} pomodoroda bir`} color="text-muted-foreground" />
                <div className="pt-2 border-t border-border/30 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Bugunki Toplam</span>
                  <span className="text-sm font-bold text-foreground">{completedTotal} pomodoro tamamlandi</span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      <BottomNavigation />
    </main>
  )
}

function InfoRow({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="flex items-center justify-between pt-3">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className={`text-sm font-semibold ${color}`}>{value}</span>
    </div>
  )
}
