"use client"

import { Minus, Plus } from "lucide-react"

interface ScoreStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max: number
  label: string
  color?: "blue" | "green" | "purple" | "pink"
}

const colorClasses = {
  blue: "bg-neon-blue/20 text-neon-blue border-neon-blue/30",
  green: "bg-neon-green/20 text-neon-green border-neon-green/30",
  purple: "bg-neon-purple/20 text-neon-purple border-neon-purple/30",
  pink: "bg-neon-pink/20 text-neon-pink border-neon-pink/30",
}

const buttonColorClasses = {
  blue: "bg-neon-blue/10 text-neon-blue hover:bg-neon-blue/20 active:bg-neon-blue/30",
  green: "bg-neon-green/10 text-neon-green hover:bg-neon-green/20 active:bg-neon-green/30",
  purple: "bg-neon-purple/10 text-neon-purple hover:bg-neon-purple/20 active:bg-neon-purple/30",
  pink: "bg-neon-pink/10 text-neon-pink hover:bg-neon-pink/20 active:bg-neon-pink/30",
}

export function ScoreStepper({
  value,
  onChange,
  min = 0,
  max,
  label,
  color = "blue",
}: ScoreStepperProps) {
  const decrease = () => {
    if (value > min) onChange(value - 1)
  }

  const increase = () => {
    if (value < max) onChange(value + 1)
  }

  return (
    <div className="flex items-center justify-between py-3 px-4 bg-card/50 rounded-2xl border border-border/50">
      <span className="text-foreground font-medium">{label}</span>
      
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={decrease}
          disabled={value <= min}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${buttonColorClasses[color]} disabled:opacity-30 disabled:cursor-not-allowed`}
        >
          <Minus className="w-5 h-5" />
        </button>
        
        <div className={`min-w-16 h-10 px-3 rounded-full flex items-center justify-center font-bold text-lg border ${colorClasses[color]}`}>
          {value}
        </div>
        
        <button
          type="button"
          onClick={increase}
          disabled={value >= max}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${buttonColorClasses[color]} disabled:opacity-30 disabled:cursor-not-allowed`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
