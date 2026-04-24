"use client"

import { useState } from "react"
import { Search, X, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onFilterClick?: () => void
}

export function SearchBar({ value, onChange, onFilterClick }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div
      className={`relative flex items-center gap-3 rounded-full bg-secondary/60 px-5 py-3 ring-2 transition-all duration-200 ${
        isFocused ? "ring-neon-blue bg-secondary" : "ring-transparent"
      }`}
    >
      <Search className={`h-5 w-5 transition-colors ${isFocused ? "text-neon-blue" : "text-muted-foreground"}`} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Bölüm veya Üniversite Ara..."
        className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-base"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="p-1 rounded-full hover:bg-muted/50 transition-colors"
          aria-label="Aramayı temizle"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      )}
      <Button
        variant="ghost"
        size="icon"
        onClick={onFilterClick}
        className="h-9 w-9 rounded-full bg-neon-purple/20 hover:bg-neon-purple/30 text-neon-purple"
      >
        <SlidersHorizontal className="h-4 w-4" />
        <span className="sr-only">Filtreler</span>
      </Button>
    </div>
  )
}
