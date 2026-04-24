"use client"

import Link from "next/link"
import { MapPin, Star, Swords } from "lucide-react"

export interface UniversityData {
  id: number
  name: string
  department: string
  city: string
  type: "state" | "private"
  score: number
  ranking: number
  logoInitials: string
  logoColor: "blue" | "green" | "purple" | "pink"
  isFavorite?: boolean
}

const logoColorClasses = {
  blue: "bg-neon-blue/20 text-neon-blue ring-neon-blue/30",
  green: "bg-neon-green/20 text-neon-green ring-neon-green/30",
  purple: "bg-neon-purple/20 text-neon-purple ring-neon-purple/30",
  pink: "bg-neon-pink/20 text-neon-pink ring-neon-pink/30",
}

interface UniversityCardProps {
  university: UniversityData
  onFavoriteToggle?: (id: number) => void
}

export function UniversityCard({ university, onFavoriteToggle }: UniversityCardProps) {
  const scoreColor =
    university.score >= 400
      ? "bg-neon-green/20 text-neon-green ring-neon-green/40"
      : university.score >= 350
        ? "bg-neon-blue/20 text-neon-blue ring-neon-blue/40"
        : university.score >= 300
          ? "bg-neon-purple/20 text-neon-purple ring-neon-purple/40"
          : "bg-neon-pink/20 text-neon-pink ring-neon-pink/40"

  const rankingColor =
    university.ranking <= 10
      ? "bg-neon-green/20 text-neon-green"
      : university.ranking <= 50
        ? "bg-neon-blue/20 text-neon-blue"
        : "bg-secondary text-muted-foreground"

  return (
    <div className="flex items-center gap-4 p-4 rounded-3xl bg-card ring-1 ring-border/50 hover:ring-neon-blue/30 transition-all duration-200 active:scale-[0.98]">
      {/* University Logo */}
      <div
        className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ring-2 ${logoColorClasses[university.logoColor]}`}
      >
        <span className="text-lg font-bold">{university.logoInitials}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-foreground font-semibold text-base truncate">{university.department}</h3>
        <p className="text-muted-foreground text-sm truncate">{university.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <MapPin className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{university.city}</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${university.type === "state" ? "bg-neon-blue/10 text-neon-blue" : "bg-neon-purple/10 text-neon-purple"}`}
          >
            {university.type === "state" ? "Devlet" : "Vakıf"}
          </span>
        </div>
      </div>

      {/* Badges and Favorite */}
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-1">
          <Link
            href={`/compare?a=${university.id}`}
            className="p-1.5 rounded-full hover:bg-neon-purple/20 transition-colors"
            aria-label="Karsilastir"
          >
            <Swords className="h-4 w-4 text-muted-foreground hover:text-neon-purple transition-colors" />
          </Link>
          <button
            onClick={() => onFavoriteToggle?.(university.id)}
            className="p-1.5 rounded-full hover:bg-secondary/50 transition-colors"
            aria-label={university.isFavorite ? "Favorilerden kaldir" : "Favorilere ekle"}
          >
            <Star
              className={`h-5 w-5 transition-colors ${university.isFavorite ? "text-neon-pink fill-neon-pink" : "text-muted-foreground"}`}
            />
          </button>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ring-1 ${scoreColor}`}>
            {university.score} puan
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${rankingColor}`}>
            #{university.ranking}
          </span>
        </div>
      </div>
    </div>
  )
}
