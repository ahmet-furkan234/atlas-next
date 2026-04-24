"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ChevronLeft,
  Zap,
  Coffee,
  Repeat,
  Check,
  Pencil,
  ChevronUp,
  ChevronDown,
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"
import { usePomodoroTemplates } from "@/hooks/use-pomodoro-templates"

// --- Stepper Input ---
function StepperInput({
  value,
  onChange,
  min,
  max,
  unit = "dk",
  color = "neon-blue",
}: {
  value: number
  onChange: (v: number) => void
  min: number
  max: number
  unit?: string
  color?: string
}) {
  const colorMap: Record<string, { text: string; bg: string; border: string }> = {
    "neon-blue":   { text: "text-neon-blue",   bg: "bg-neon-blue/10",   border: "border-neon-blue/30" },
    "neon-green":  { text: "text-neon-green",  bg: "bg-neon-green/10",  border: "border-neon-green/30" },
    "neon-purple": { text: "text-neon-purple", bg: "bg-neon-purple/10", border: "border-neon-purple/30" },
    "neon-pink":   { text: "text-neon-pink",   bg: "bg-neon-pink/10",   border: "border-neon-pink/30" },
  }
  const c = colorMap[color] ?? colorMap["neon-blue"]

  return (
    <div className={`flex items-center justify-between px-4 py-3 rounded-2xl border ${c.bg} ${c.border}`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="w-10 h-10 rounded-full bg-background/60 border border-border flex items-center justify-center text-xl font-bold text-foreground disabled:opacity-30 active:scale-95 transition-all"
      >
        <ChevronDown className="w-5 h-5" />
      </button>

      <div className="flex flex-col items-center">
        <span className={`text-4xl font-black tabular-nums ${c.text}`}>{value}</span>
        <span className="text-xs text-muted-foreground mt-0.5">{unit}</span>
      </div>

      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="w-10 h-10 rounded-full bg-background/60 border border-border flex items-center justify-center text-xl font-bold text-foreground disabled:opacity-30 active:scale-95 transition-all"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  )
}

// --- Section Card ---
function SectionCard({
  icon,
  iconColor,
  iconBg,
  title,
  hint,
  children,
}: {
  icon: React.ReactNode
  iconColor: string
  iconBg: string
  title: string
  hint: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-3xl bg-card border border-border/50 overflow-hidden">
      <div className="flex items-start gap-3 px-5 pt-5 pb-3">
        <div className={`p-2 rounded-xl ${iconBg}`}>
          <span className={iconColor}>{icon}</span>
        </div>
        <div>
          <p className="font-bold text-foreground text-base leading-tight">{title}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{hint}</p>
        </div>
      </div>
      <div className="px-5 pb-5">{children}</div>
    </div>
  )
}

// --- Quick Presets ---
const focusPresets = [25, 40, 50, 60]
const shortPresets = [5, 10]
const longPresets = [15, 20, 30]
const freqPresets = [2, 3, 4, 5]

function PresetChips({
  values,
  active,
  onSelect,
  color,
}: {
  values: number[]
  active: number
  onSelect: (v: number) => void
  color: string
}) {
  const colorMap: Record<string, { active: string; inactive: string }> = {
    "neon-blue":   { active: "bg-neon-blue text-background",   inactive: "bg-background/50 border border-border text-muted-foreground hover:border-neon-blue/50" },
    "neon-green":  { active: "bg-neon-green text-background",  inactive: "bg-background/50 border border-border text-muted-foreground hover:border-neon-green/50" },
    "neon-purple": { active: "bg-neon-purple text-background", inactive: "bg-background/50 border border-border text-muted-foreground hover:border-neon-purple/50" },
    "neon-pink":   { active: "bg-neon-pink text-background",   inactive: "bg-background/50 border border-border text-muted-foreground hover:border-neon-pink/50" },
  }
  const c = colorMap[color] ?? colorMap["neon-blue"]

  return (
    <div className="flex gap-2 flex-wrap mt-3">
      {values.map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onSelect(v)}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95 ${
            active === v ? c.active : c.inactive
          }`}
        >
          {v} dk
        </button>
      ))}
    </div>
  )
}

// --- Main Page ---
export default function NewPomodoroPage() {
  const router = useRouter()
  const { saveTemplate } = usePomodoroTemplates()

  const [name, setName] = useState("")
  const [focusDuration, setFocusDuration] = useState(25)
  const [shortBreak, setShortBreak] = useState(5)
  const [longBreak, setLongBreak] = useState(15)
  const [frequency, setFrequency] = useState(4)
  const [saved, setSaved] = useState(false)

  const totalCycleMin =
    focusDuration * frequency + shortBreak * (frequency - 1) + longBreak

  const handleSave = () => {
    if (!name.trim()) return
    saveTemplate({
      name: name.trim(),
      focusDuration,
      shortBreakDuration: shortBreak,
      longBreakDuration: longBreak,
      longBreakFrequency: frequency,
    })
    setSaved(true)
    setTimeout(() => router.push("/pomodoro"), 900)
  }

  const isValid = name.trim().length > 0

  return (
    <main className="min-h-screen bg-background pb-32">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link
            href="/pomodoro"
            className="p-2 rounded-full bg-card hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </Link>
          <h1 className="text-base font-bold text-foreground">Yeni Pomodoro Olustur</h1>
          <div className="w-9" />
        </div>
      </header>

      <div className="px-4 pt-6 space-y-5">

        {/* Step 1 — Name */}
        <SectionCard
          icon={<Pencil className="w-5 h-5" />}
          iconColor="text-neon-blue"
          iconBg="bg-neon-blue/15"
          title="Seans Adi"
          hint="Oturuma anlamlı bir isim ver"
        >
          <div className="relative mt-1">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ornegin: YKS Matematik Odagi"
              maxLength={40}
              className="w-full px-4 py-3.5 rounded-2xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground/50 text-sm font-medium focus:outline-none focus:border-neon-blue/50 focus:ring-2 focus:ring-neon-blue/10 transition-all"
            />
            {name.length > 0 && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                {name.length}/40
              </span>
            )}
          </div>
        </SectionCard>

        {/* Step 2 — Focus Duration */}
        <SectionCard
          icon={<Zap className="w-5 h-5" />}
          iconColor="text-neon-blue"
          iconBg="bg-neon-blue/15"
          title="Odak Suresi"
          hint="Onerilir: 25 – 60 dakika"
        >
          <StepperInput
            value={focusDuration}
            onChange={setFocusDuration}
            min={10}
            max={90}
            color="neon-blue"
          />
          <PresetChips
            values={focusPresets}
            active={focusDuration}
            onSelect={setFocusDuration}
            color="neon-blue"
          />
        </SectionCard>

        {/* Step 3 — Short Break */}
        <SectionCard
          icon={<Coffee className="w-5 h-5" />}
          iconColor="text-neon-green"
          iconBg="bg-neon-green/15"
          title="Kisa Mola Suresi"
          hint="Onerilir: 5 – 10 dakika"
        >
          <StepperInput
            value={shortBreak}
            onChange={setShortBreak}
            min={1}
            max={30}
            color="neon-green"
          />
          <PresetChips
            values={shortPresets}
            active={shortBreak}
            onSelect={setShortBreak}
            color="neon-green"
          />
        </SectionCard>

        {/* Step 4 — Long Break */}
        <SectionCard
          icon={<Coffee className="w-5 h-5" />}
          iconColor="text-neon-purple"
          iconBg="bg-neon-purple/15"
          title="Uzun Mola Suresi"
          hint="Onerilir: 15 – 30 dakika"
        >
          <StepperInput
            value={longBreak}
            onChange={setLongBreak}
            min={5}
            max={60}
            color="neon-purple"
          />
          <PresetChips
            values={longPresets}
            active={longBreak}
            onSelect={setLongBreak}
            color="neon-purple"
          />
        </SectionCard>

        {/* Step 5 — Frequency */}
        <SectionCard
          icon={<Repeat className="w-5 h-5" />}
          iconColor="text-neon-pink"
          iconBg="bg-neon-pink/15"
          title="Uzun Mola Sikligi"
          hint="Kac pomodoroda bir uzun mola?"
        >
          <StepperInput
            value={frequency}
            onChange={setFrequency}
            min={2}
            max={8}
            unit="pomodoro"
            color="neon-pink"
          />
          <div className="flex gap-2 flex-wrap mt-3">
            {freqPresets.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setFrequency(v)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95 ${
                  frequency === v
                    ? "bg-neon-pink text-background"
                    : "bg-background/50 border border-border text-muted-foreground hover:border-neon-pink/50"
                }`}
              >
                Her {v} pomodoro
              </button>
            ))}
          </div>
        </SectionCard>

        {/* Summary Card */}
        <div className="rounded-3xl bg-card border border-border/50 px-5 py-4 space-y-3">
          <p className="text-sm font-bold text-foreground">Ozet</p>
          <div className="grid grid-cols-2 gap-3">
            <SummaryItem label="Odak" value={`${focusDuration} dk`} color="text-neon-blue" />
            <SummaryItem label="Kisa Mola" value={`${shortBreak} dk`} color="text-neon-green" />
            <SummaryItem label="Uzun Mola" value={`${longBreak} dk`} color="text-neon-purple" />
            <SummaryItem label="Siklik" value={`Her ${frequency} seans`} color="text-neon-pink" />
          </div>
          <div className="pt-3 border-t border-border/30 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Tam dongu suresi</span>
            <span className="text-sm font-bold text-foreground">~{totalCycleMin} dakika</span>
          </div>
        </div>

      </div>

      {/* Sticky Save Button */}
      <div className="fixed bottom-20 left-0 right-0 px-4 z-40">
        <button
          type="button"
          onClick={handleSave}
          disabled={!isValid || saved}
          className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${
            saved
              ? "bg-neon-green/90 text-background"
              : isValid
              ? "bg-neon-blue text-background shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          {saved ? (
            <>
              <Check className="w-5 h-5" />
              Kaydedildi
            </>
          ) : (
            "Pomodoronu Kaydet"
          )}
        </button>
      </div>

      <BottomNavigation />
    </main>
  )
}

function SummaryItem({
  label,
  value,
  color,
}: {
  label: string
  value: string
  color: string
}) {
  return (
    <div className="flex flex-col gap-0.5 px-3 py-2 rounded-xl bg-secondary/30">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`text-sm font-bold ${color}`}>{value}</span>
    </div>
  )
}
