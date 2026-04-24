"use client"

import { useState } from "react"
import { ArrowLeft, RotateCcw, GraduationCap, ChevronRight } from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"

// ─── Types ────────────────────────────────────────────────────────────────────
type ScoreType = "TYT" | "SAY" | "EA" | "SOZ" | "DIL"
type ActiveSection = "TYT" | "AYT" | "YDT"

interface TYTScores { turkce: number; sosyal: number; matematik: number; fen: number }
interface AYTScores { edebiyat: number; tarih1: number; cografya1: number; matematik: number; fizik: number; kimya: number; biyoloji: number }
interface YDTScores { yabancidil: number }

// ─── Constants ────────────────────────────────────────────────────────────────
const TYT_LIMITS = { turkce: 40, sosyal: 20, matematik: 40, fen: 20 }
const AYT_LIMITS: Record<string, number> = { edebiyat: 24, tarih1: 10, cografya1: 6, matematik: 40, fizik: 14, kimya: 13, biyoloji: 13 }
const YDT_LIMITS = { yabancidil: 80 }

const AYT_SAY_SUBJECTS  = ["matematik","fizik","kimya","biyoloji"] as const
const AYT_EA_SUBJECTS   = ["matematik","edebiyat","tarih1","cografya1"] as const
const AYT_SOZ_SUBJECTS  = ["edebiyat","tarih1","cografya1"] as const

const SUBJECT_LABELS: Record<string, string> = {
  turkce: "Turkce", sosyal: "Sosyal Bilimler", matematik: "Matematik", fen: "Fen Bilimleri",
  edebiyat: "Edebiyat", tarih1: "Tarih-1", cografya1: "Cografya-1",
  fizik: "Fizik", kimya: "Kimya", biyoloji: "Biyoloji", yabancidil: "Yabanci Dil",
}

const SUBJECT_COLORS: Record<string, { accent: string; glow: string }> = {
  turkce:     { accent: "text-neon-blue",   glow: "bg-neon-blue" },
  sosyal:     { accent: "text-neon-green",  glow: "bg-neon-green" },
  matematik:  { accent: "text-neon-purple", glow: "bg-neon-purple" },
  fen:        { accent: "text-neon-blue",   glow: "bg-neon-blue" },
  edebiyat:   { accent: "text-neon-pink",   glow: "bg-neon-pink" },
  tarih1:     { accent: "text-neon-blue",   glow: "bg-neon-blue" },
  cografya1:  { accent: "text-neon-green",  glow: "bg-neon-green" },
  fizik:      { accent: "text-neon-blue",   glow: "bg-neon-blue" },
  kimya:      { accent: "text-neon-green",  glow: "bg-neon-green" },
  biyoloji:   { accent: "text-neon-purple", glow: "bg-neon-purple" },
  yabancidil: { accent: "text-neon-green",  glow: "bg-neon-green" },
}

const SCORE_TYPE_INFO: Record<ScoreType, { label: string; color: string; bgColor: string; desc: string }> = {
  TYT: { label: "TYT", color: "text-neon-blue",   bgColor: "bg-neon-blue/80",   desc: "Temel Yetenek" },
  SAY: { label: "SAY", color: "text-neon-blue",   bgColor: "bg-neon-blue/80",   desc: "Sayisal" },
  EA:  { label: "EA",  color: "text-neon-purple", bgColor: "bg-neon-purple/80", desc: "Esit Agirlik" },
  SOZ: { label: "SOZ", color: "text-neon-pink",   bgColor: "bg-neon-pink/80",   desc: "Sozel" },
  DIL: { label: "DIL", color: "text-neon-green",  bgColor: "bg-neon-green/80",  desc: "Dil" },
}

// ─── Net Input Card ───────────────────────────────────────────────────────────
function NetInputCard({
  label, value, onChange, max, colorKey,
}: {
  label: string; value: number; onChange: (v: number) => void; max: number; colorKey: string
}) {
  const c = SUBJECT_COLORS[colorKey] ?? SUBJECT_COLORS.matematik
  const pct = (value / max) * 100

  return (
    <div className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-card/50 border border-border/30 gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className={`w-1 h-8 rounded-full flex-shrink-0 ${c.glow} opacity-80`} />
        <div className="min-w-0">
          <p className="font-medium text-foreground text-sm truncate">{label}</p>
          <div className="mt-1 h-1 w-20 rounded-full bg-border/40 overflow-hidden">
            <div
              className={`h-full rounded-full ${c.glow} opacity-70 transition-all duration-300`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value <= 0}
          className="w-9 h-9 rounded-xl bg-secondary/70 flex items-center justify-center font-bold text-lg text-foreground disabled:opacity-25 active:scale-90 transition-all"
        >-</button>
        <div className="w-12 h-9 rounded-xl bg-background/60 border border-border/50 flex items-center justify-center">
          <span className={`font-bold text-sm ${c.accent}`}>{value}</span>
        </div>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="w-9 h-9 rounded-xl bg-secondary/70 flex items-center justify-center font-bold text-lg text-foreground disabled:opacity-25 active:scale-90 transition-all"
        >+</button>
      </div>
    </div>
  )
}

// ─── Section Tab ─────────────────────────────────────────────────────────────
function SectionTab({
  label, sublabel, active, onClick, activeClass,
}: {
  label: string; sublabel: string; active: boolean; onClick: () => void; activeClass: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 py-3 rounded-full text-sm font-semibold transition-all flex flex-col items-center gap-0.5 ${
        active ? `${activeClass} text-white` : "text-muted-foreground"
      }`}
    >
      <span>{label}</span>
      <span className="text-xs opacity-75">{sublabel}</span>
    </button>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CalculatorPage() {
  const [scoreType, setScoreType] = useState<ScoreType>("SAY")
  const [activeSection, setActiveSection] = useState<ActiveSection>("TYT")
  const [diplomaNote, setDiplomaNote] = useState(85)
  const [showResult, setShowResult] = useState(false)
  const [tyt, setTyt] = useState<TYTScores>({ turkce: 0, sosyal: 0, matematik: 0, fen: 0 })
  const [ayt, setAyt] = useState<AYTScores>({ edebiyat: 0, tarih1: 0, cografya1: 0, matematik: 0, fizik: 0, kimya: 0, biyoloji: 0 })
  const [ydt, setYdt] = useState<YDTScores>({ yabancidil: 0 })

  const isTytOnly = scoreType === "TYT"
  const isDil     = scoreType === "DIL"
  const sections: ActiveSection[] = isTytOnly ? ["TYT"] : isDil ? ["TYT", "YDT"] : ["TYT", "AYT"]

  const handleScoreTypeChange = (type: ScoreType) => {
    setScoreType(type)
    setActiveSection("TYT")
    setShowResult(false)
  }

  const tytTotal = tyt.turkce + tyt.sosyal + tyt.matematik + tyt.fen
  const tytMax   = 40 + 20 + 40 + 20

  const getAytSubjects = () => {
    if (scoreType === "SAY") return AYT_SAY_SUBJECTS
    if (scoreType === "EA")  return AYT_EA_SUBJECTS
    return AYT_SOZ_SUBJECTS
  }

  const aytSubjects = getAytSubjects()
  const aytTotal    = aytSubjects.reduce((s, k) => s + ayt[k as keyof AYTScores], 0)
  const aytMax      = aytSubjects.reduce((s, k) => s + AYT_LIMITS[k], 0)
  const ydtTotal    = ydt.yabancidil
  const secondTotal = isDil ? ydtTotal : aytTotal
  const secondMax   = isDil ? YDT_LIMITS.yabancidil : aytMax

  const obp                = diplomaNote * 5
  const yerlestirmeKatkisi = obp * 0.12

  const calculate = () => {
    const tytBase =
      tyt.turkce * 3.3 + tyt.sosyal * 3.4 +
      tyt.matematik * 3.3 + tyt.fen * 3.4

    let fieldBase = 0
    if (isTytOnly) {
      // TYT only — no field component
      fieldBase = 0
    } else if (!isDil) {
      if (scoreType === "SAY") {
        fieldBase = ayt.matematik * 3 + ayt.fizik * 3 + ayt.kimya * 3.1 + ayt.biyoloji * 3.1
      } else if (scoreType === "EA") {
        fieldBase = ayt.matematik * 3 + ayt.edebiyat * 3 + ayt.tarih1 * 2.8 + ayt.cografya1 * 3.3
      } else {
        fieldBase = ayt.edebiyat * 3 + ayt.tarih1 * 2.8 + ayt.cografya1 * 3.3
      }
    } else {
      fieldBase = ydt.yabancidil * 1.875
    }

    const tytWeight  = isTytOnly ? 1 : 0.4
    const aytWeight  = isTytOnly ? 0 : 0.6
    const ham         = 100 + tytBase * tytWeight + fieldBase * aytWeight
    const yerlestirme = ham + yerlestirmeKatkisi
    return {
      ham:         Math.round(ham         * 1000) / 1000,
      yerlestirme: Math.round(yerlestirme * 1000) / 1000,
    }
  }

  const result = calculate()

  const handleReset = () => {
    setTyt({ turkce: 0, sosyal: 0, matematik: 0, fen: 0 })
    setAyt({ edebiyat: 0, tarih1: 0, cografya1: 0, matematik: 0, fizik: 0, kimya: 0, biyoloji: 0 })
    setYdt({ yabancidil: 0 })
    setDiplomaNote(85)
    setShowResult(false)
  }

  const sectionActiveClass: Record<ActiveSection, string> = {
    TYT: "bg-neon-blue/80",
    AYT: "bg-neon-purple/80",
    YDT: "bg-neon-green/80",
  }

  const typeInfo = SCORE_TYPE_INFO[scoreType]

  return (
    <div className="min-h-screen bg-background flex flex-col">

      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/60 backdrop-blur-xl border-b border-border/30">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link
              href="/study"
              className="w-10 h-10 rounded-full bg-secondary/50 border border-border/30 flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <div>
              <h1 className="text-base font-bold text-foreground leading-tight">YKS Puan Hesaplama</h1>
              <p className="text-xs text-muted-foreground leading-tight">Net girisi ve diploma notunu gir</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="w-10 h-10 rounded-full bg-secondary/50 border border-border/30 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-56">

        {/* Score Type Selector */}
        <div className="px-4 pt-4">
          <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Puan Turu</p>
          <div className="grid grid-cols-5 gap-1.5">
            {(["TYT","SAY","EA","SOZ","DIL"] as ScoreType[]).map((type) => {
              const info   = SCORE_TYPE_INFO[type]
              const active = scoreType === type
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleScoreTypeChange(type)}
                  className={`py-3 rounded-2xl flex flex-col items-center gap-0.5 transition-all border ${
                    active
                      ? "bg-card border-border/60 shadow-sm"
                      : "bg-card/40 border-border/20 text-muted-foreground hover:border-border/40"
                  }`}
                >
                  <span className={`text-sm font-bold ${active ? info.color : ""}`}>{info.label}</span>
                  <span className="text-[10px] text-muted-foreground">{info.desc}</span>
                  {active && (
                    <div className={`w-1.5 h-1.5 rounded-full mt-0.5 ${info.color.replace("text-","bg-")}`} />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Section Tabs */}
        <div className="px-4 mt-4">
          <div className="p-1.5 bg-card/50 border border-border/30 rounded-full flex gap-1">
            {sections.map((sec) => {
              const isFirst = sec === "TYT"
              const total   = isFirst ? tytTotal : secondTotal
              const max     = isFirst ? tytMax   : secondMax
              return (
                <SectionTab
                  key={sec}
                  label={sec}
                  sublabel={`${total}/${max}`}
                  active={activeSection === sec}
                  onClick={() => setActiveSection(sec)}
                  activeClass={sectionActiveClass[sec]}
                />
              )
            })}
          </div>
        </div>

        {/* OBP Slider */}
        <div className="px-4 mt-4">
          <div className="p-4 rounded-2xl bg-card/50 border border-border/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-neon-blue/70" />
                <span className="text-sm font-medium text-foreground">Diploma Notu (OBP)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">OBP: <span className="text-foreground font-medium">{obp}</span></span>
                <span className={`text-sm font-bold ${typeInfo.color}`}>{diplomaNote}</span>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={diplomaNote}
              onChange={(e) => { setDiplomaNote(Number(e.target.value)); setShowResult(false) }}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-neon-blue
                [&::-webkit-slider-thumb]:shadow-[0_0_6px_rgba(59,130,246,0.5)] [&::-webkit-slider-thumb]:cursor-pointer
                [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full
                [&::-moz-range-thumb]:bg-neon-blue [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
              style={{ background: `linear-gradient(to right,rgba(59,130,246,.7) ${diplomaNote}%,rgba(39,39,42,.6) ${diplomaNote}%)` }}
            />
            <div className="mt-2 flex justify-between">
              <span className="text-xs text-muted-foreground/60">0</span>
              <span className="text-xs text-muted-foreground">OBP katkisi: <span className="text-neon-blue/80 font-medium">+{yerlestirmeKatkisi.toFixed(3)}</span></span>
              <span className="text-xs text-muted-foreground/60">100</span>
            </div>
          </div>
        </div>

        {/* Net Cards */}
        <div className="px-4 mt-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              {activeSection} Netleri
            </p>
            {activeSection !== "TYT" && (
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-card border border-border/40 ${typeInfo.color}`}>
                {typeInfo.desc}
              </span>
            )}
          </div>

          {activeSection === "TYT" && (
            <>
              {(["turkce","sosyal","matematik","fen"] as (keyof TYTScores)[]).map((key) => (
                <NetInputCard
                  key={key}
                  label={SUBJECT_LABELS[key]}
                  value={tyt[key]}
                  onChange={(v) => { setTyt(p => ({ ...p, [key]: v })); setShowResult(false) }}
                  max={TYT_LIMITS[key]}
                  colorKey={key}
                />
              ))}
            </>
          )}

          {activeSection === "AYT" && (
            <>
              {aytSubjects.map((key) => (
                <NetInputCard
                  key={key}
                  label={SUBJECT_LABELS[key]}
                  value={ayt[key as keyof AYTScores]}
                  onChange={(v) => { setAyt(p => ({ ...p, [key]: v })); setShowResult(false) }}
                  max={AYT_LIMITS[key]}
                  colorKey={key}
                />
              ))}
            </>
          )}

          {activeSection === "YDT" && (
            <NetInputCard
              label={SUBJECT_LABELS.yabancidil}
              value={ydt.yabancidil}
              onChange={(v) => { setYdt({ yabancidil: v }); setShowResult(false) }}
              max={YDT_LIMITS.yabancidil}
              colorKey="yabancidil"
            />
          )}
        </div>

        {/* Navigate hint — hidden in TYT-only mode */}
        {!isTytOnly && (
          <div className="px-4 mt-4">
            <button
              type="button"
              onClick={() => setActiveSection(activeSection === "TYT" ? (isDil ? "YDT" : "AYT") : "TYT")}
              className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-card/30 border border-border/20 text-muted-foreground hover:border-border/40 transition-colors"
            >
              <span className="text-sm">
                {activeSection === "TYT"
                  ? `${isDil ? "YDT" : "AYT"} netlerini gir`
                  : "TYT netlerini gir"}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Fixed Bottom */}
      <div className="fixed bottom-16 left-0 right-0 px-4 py-3 bg-background/80 backdrop-blur-xl border-t border-border/30 space-y-3">
        {showResult && (
          <div className="rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm overflow-hidden">
            <div className="flex">
              <div className="flex-1 flex flex-col items-center justify-center py-3 border-r border-border/30">
                <span className="text-xs text-muted-foreground">Ham Puan</span>
                <span className="text-lg font-bold text-foreground mt-0.5">{result.ham}</span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center py-3">
                <span className="text-xs text-muted-foreground">Yerlestirme Puani</span>
                <span className={`text-xl font-black mt-0.5 ${typeInfo.color}`}>{result.yerlestirme}</span>
                <span className="text-[10px] text-muted-foreground mt-0.5">OBP Dahil</span>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowResult(true)}
          className={`w-full py-4 rounded-full font-bold text-white text-base active:scale-[0.98] transition-all ${typeInfo.bgColor}`}
        >
          Puanimi Hesapla
        </button>
      </div>

      <BottomNavigation />
    </div>
  )
}
