"use client"

import { useRef } from "react"

interface FilterChip {
  id: string
  label: string
  color: "blue" | "green" | "purple" | "pink"
}

const filterChips: FilterChip[] = [
  { id: "engineering", label: "Mühendislik", color: "blue" },
  { id: "medicine", label: "Tıp", color: "green" },
  { id: "istanbul", label: "İstanbul", color: "purple" },
  { id: "ankara", label: "Ankara", color: "pink" },
  { id: "state", label: "Devlet Üni.", color: "blue" },
  { id: "private", label: "Vakıf Üni.", color: "green" },
  { id: "law", label: "Hukuk", color: "purple" },
  { id: "business", label: "İşletme", color: "pink" },
]

const colorClasses = {
  blue: {
    default: "bg-secondary/60 text-muted-foreground ring-transparent",
    active: "bg-neon-blue/20 text-neon-blue ring-neon-blue/50",
  },
  green: {
    default: "bg-secondary/60 text-muted-foreground ring-transparent",
    active: "bg-neon-green/20 text-neon-green ring-neon-green/50",
  },
  purple: {
    default: "bg-secondary/60 text-muted-foreground ring-transparent",
    active: "bg-neon-purple/20 text-neon-purple ring-neon-purple/50",
  },
  pink: {
    default: "bg-secondary/60 text-muted-foreground ring-transparent",
    active: "bg-neon-pink/20 text-neon-pink ring-neon-pink/50",
  },
}

interface FilterChipsProps {
  selectedFilters: string[]
  onFilterToggle: (filterId: string) => void
}

export function FilterChips({ selectedFilters, onFilterToggle }: FilterChipsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={scrollRef}
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {filterChips.map((chip) => {
        const isActive = selectedFilters.includes(chip.id)
        const colors = colorClasses[chip.color]

        return (
          <button
            key={chip.id}
            onClick={() => onFilterToggle(chip.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium ring-2 transition-all duration-200 active:scale-95 ${
              isActive ? colors.active : colors.default
            }`}
          >
            {chip.label}
          </button>
        )
      })}
    </div>
  )
}
