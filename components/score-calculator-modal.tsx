"use client"

import { useState } from "react"
import { X, Calculator, Sparkles } from "lucide-react"
import { ScoreStepper } from "./score-stepper"

interface ScoreCalculatorModalProps {
  isOpen: boolean
  onClose: () => void
}

interface TYTScores {
  turkce: number
  sosyal: number
  matematik: number
  fen: number
}

interface AYTScores {
  edebiyat: number
  tarih1: number
  cografya1: number
  matematik: number
  fizik: number
  kimya: number
  biyoloji: number
}

const TYT_LIMITS = {
  turkce: 40,
  sosyal: 20,
  matematik: 40,
  fen: 20,
}

const AYT_LIMITS = {
  edebiyat: 24,
  tarih1: 10,
  cografya1: 6,
  matematik: 40,
  fizik: 14,
  kimya: 13,
  biyoloji: 13,
}

export function ScoreCalculatorModal({ isOpen, onClose }: ScoreCalculatorModalProps) {
  const [activeSection, setActiveSection] = useState<"TYT" | "AYT">("TYT")
  const [tytScores, setTytScores] = useState<TYTScores>({
    turkce: 0,
    sosyal: 0,
    matematik: 0,
    fen: 0,
  })
  const [aytScores, setAytScores] = useState<AYTScores>({
    edebiyat: 0,
    tarih1: 0,
    cografya1: 0,
    matematik: 0,
    fizik: 0,
    kimya: 0,
    biyoloji: 0,
  })
  const [calculatedScore, setCalculatedScore] = useState<number | null>(null)

  const updateTytScore = (key: keyof TYTScores, value: number) => {
    setTytScores((prev) => ({ ...prev, [key]: value }))
    setCalculatedScore(null)
  }

  const updateAytScore = (key: keyof AYTScores, value: number) => {
    setAytScores((prev) => ({ ...prev, [key]: value }))
    setCalculatedScore(null)
  }

  const calculateScore = () => {
    // Simplified score calculation formula
    const tytTotal =
      tytScores.turkce * 3.3 +
      tytScores.sosyal * 3.4 +
      tytScores.matematik * 3.3 +
      tytScores.fen * 3.4

    const aytTotal =
      aytScores.edebiyat * 3 +
      aytScores.tarih1 * 2.8 +
      aytScores.cografya1 * 3.3 +
      aytScores.matematik * 3 +
      aytScores.fizik * 3 +
      aytScores.kimya * 3.1 +
      aytScores.biyoloji * 3.1

    const baseScore = 100 + tytTotal * 0.4 + aytTotal * 0.6
    setCalculatedScore(Math.round(baseScore * 100) / 100)
  }

  const resetScores = () => {
    setTytScores({ turkce: 0, sosyal: 0, matematik: 0, fen: 0 })
    setAytScores({
      edebiyat: 0,
      tarih1: 0,
      cografya1: 0,
      matematik: 0,
      fizik: 0,
      kimya: 0,
      biyoloji: 0,
    })
    setCalculatedScore(null)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md max-h-[90vh] bg-background rounded-t-3xl sm:rounded-3xl border border-border/50 overflow-hidden flex flex-col animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-neon-blue" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Puan Hesapla</h2>
              <p className="text-xs text-muted-foreground">Net sayilarini gir</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex p-2 mx-4 mt-4 bg-secondary rounded-full">
          <button
            type="button"
            onClick={() => setActiveSection("TYT")}
            className={`flex-1 py-2.5 rounded-full font-semibold text-sm transition-all ${
              activeSection === "TYT"
                ? "bg-neon-blue text-background shadow-lg shadow-neon-blue/30"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            TYT
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("AYT")}
            className={`flex-1 py-2.5 rounded-full font-semibold text-sm transition-all ${
              activeSection === "AYT"
                ? "bg-neon-purple text-background shadow-lg shadow-neon-purple/30"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            AYT
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeSection === "TYT" ? (
            <>
              <ScoreStepper
                label="Turkce"
                value={tytScores.turkce}
                onChange={(v) => updateTytScore("turkce", v)}
                max={TYT_LIMITS.turkce}
                color="blue"
              />
              <ScoreStepper
                label="Sosyal Bilimler"
                value={tytScores.sosyal}
                onChange={(v) => updateTytScore("sosyal", v)}
                max={TYT_LIMITS.sosyal}
                color="green"
              />
              <ScoreStepper
                label="Temel Matematik"
                value={tytScores.matematik}
                onChange={(v) => updateTytScore("matematik", v)}
                max={TYT_LIMITS.matematik}
                color="purple"
              />
              <ScoreStepper
                label="Fen Bilimleri"
                value={tytScores.fen}
                onChange={(v) => updateTytScore("fen", v)}
                max={TYT_LIMITS.fen}
                color="pink"
              />
            </>
          ) : (
            <>
              <ScoreStepper
                label="Turk Dili ve Edebiyati"
                value={aytScores.edebiyat}
                onChange={(v) => updateAytScore("edebiyat", v)}
                max={AYT_LIMITS.edebiyat}
                color="blue"
              />
              <ScoreStepper
                label="Tarih-1"
                value={aytScores.tarih1}
                onChange={(v) => updateAytScore("tarih1", v)}
                max={AYT_LIMITS.tarih1}
                color="green"
              />
              <ScoreStepper
                label="Cografya-1"
                value={aytScores.cografya1}
                onChange={(v) => updateAytScore("cografya1", v)}
                max={AYT_LIMITS.cografya1}
                color="purple"
              />
              <ScoreStepper
                label="Matematik"
                value={aytScores.matematik}
                onChange={(v) => updateAytScore("matematik", v)}
                max={AYT_LIMITS.matematik}
                color="pink"
              />
              <ScoreStepper
                label="Fizik"
                value={aytScores.fizik}
                onChange={(v) => updateAytScore("fizik", v)}
                max={AYT_LIMITS.fizik}
                color="blue"
              />
              <ScoreStepper
                label="Kimya"
                value={aytScores.kimya}
                onChange={(v) => updateAytScore("kimya", v)}
                max={AYT_LIMITS.kimya}
                color="green"
              />
              <ScoreStepper
                label="Biyoloji"
                value={aytScores.biyoloji}
                onChange={(v) => updateAytScore("biyoloji", v)}
                max={AYT_LIMITS.biyoloji}
                color="purple"
              />
            </>
          )}
        </div>

        {/* Result Display */}
        {calculatedScore !== null && (
          <div className="mx-4 p-4 bg-neon-green/10 border border-neon-green/30 rounded-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-neon-green" />
                <span className="text-sm font-medium text-neon-green">Tahmini Puanin</span>
              </div>
              <span className="text-2xl font-bold text-neon-green">{calculatedScore}</span>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="p-4 space-y-3 border-t border-border/50">
          <button
            type="button"
            onClick={calculateScore}
            className="w-full py-4 rounded-full bg-neon-blue text-background font-bold text-lg shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50 active:scale-[0.98] transition-all"
          >
            Puanimi Hesapla
          </button>
          <button
            type="button"
            onClick={resetScores}
            className="w-full py-3 rounded-full bg-secondary text-muted-foreground font-medium hover:text-foreground transition-colors"
          >
            Sifirla
          </button>
        </div>
      </div>
    </div>
  )
}
