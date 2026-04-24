"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Department {
  id: number
  name: string
  university: string
  logo: string
  color: string
}

const departments: Department[] = [
  {
    id: 1,
    name: "Bilgisayar Müh.",
    university: "ODTÜ",
    logo: "🏛️",
    color: "from-neon-blue/30 to-neon-blue/10",
  },
  {
    id: 2,
    name: "Tıp Fakültesi",
    university: "Hacettepe",
    logo: "⚕️",
    color: "from-neon-green/30 to-neon-green/10",
  },
  {
    id: 3,
    name: "Hukuk",
    university: "Ankara Ü.",
    logo: "⚖️",
    color: "from-neon-purple/30 to-neon-purple/10",
  },
  {
    id: 4,
    name: "Yazılım Müh.",
    university: "İTÜ",
    logo: "💻",
    color: "from-neon-pink/30 to-neon-pink/10",
  },
  {
    id: 5,
    name: "Elektrik-Elektronik",
    university: "Boğaziçi",
    logo: "⚡",
    color: "from-neon-blue/30 to-neon-blue/10",
  },
  {
    id: 6,
    name: "Psikoloji",
    university: "Koç Ü.",
    logo: "🧠",
    color: "from-neon-green/30 to-neon-green/10",
  },
]

export function TrendingDepartments() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 140
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-neon-pink" />
          <h2 className="text-foreground text-lg font-semibold">Trend Bölümler</h2>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("left")}
            className="h-8 w-8 rounded-full bg-secondary/50 hover:bg-secondary"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Sola kaydır</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("right")}
            className="h-8 w-8 rounded-full bg-secondary/50 hover:bg-secondary"
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Sağa kaydır</span>
          </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {departments.map((dept) => (
          <button
            key={dept.id}
            type="button"
            className={`flex-shrink-0 w-[120px] h-[140px] rounded-3xl p-4 bg-gradient-to-br ${dept.color} ring-1 ring-border/50 snap-start transition-all hover:scale-[1.03] active:scale-[0.97] flex flex-col items-center justify-center gap-2 text-center`}
          >
            <div className="text-3xl mb-1">{dept.logo}</div>
            <p className="text-foreground text-sm font-medium leading-tight">{dept.name}</p>
            <p className="text-muted-foreground text-xs">{dept.university}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
