"use client"

import React from "react"

import { Calculator, BookOpen, Target, Clock } from "lucide-react"

interface QuickAction {
  id: number
  icon: React.ElementType
  label: string
  color: "blue" | "green" | "purple" | "pink"
}

const actions: QuickAction[] = [
  { id: 1, icon: Calculator, label: "Puan Hesapla", color: "blue" },
  { id: 2, icon: Target, label: "Sıralama Tah.", color: "green" },
  { id: 3, icon: BookOpen, label: "Konu Takip", color: "purple" },
  { id: 4, icon: Clock, label: "Pomodoro", color: "pink" },
]

const colorClasses = {
  blue: "bg-neon-blue/15 text-neon-blue ring-neon-blue/40",
  green: "bg-neon-green/15 text-neon-green ring-neon-green/40",
  purple: "bg-neon-purple/15 text-neon-purple ring-neon-purple/40",
  pink: "bg-neon-pink/15 text-neon-pink ring-neon-pink/40",
}

export function QuickActions() {
  return (
    <div>
      <h2 className="text-foreground text-lg font-semibold mb-4 px-1">Hızlı Erişim</h2>
      <div className="grid grid-cols-4 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            className={`flex flex-col items-center gap-2 p-4 rounded-3xl ring-2 transition-all hover:scale-[1.03] active:scale-[0.97] ${colorClasses[action.color]}`}
          >
            <action.icon className="h-6 w-6" />
            <span className="text-foreground text-xs font-medium text-center leading-tight">
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
