"use client"

import React from "react"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, TrendingUp, Users, GraduationCap, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StatCard {
  id: number
  icon: React.ElementType
  value: string
  change: string
  label: string
  color: "blue" | "green" | "purple" | "pink"
}

const statsData: StatCard[] = [
  {
    id: 1,
    icon: GraduationCap,
    value: "12,450",
    change: "+10%",
    label: "Bilgisayar Müh. Kontenjanları",
    color: "blue",
  },
  {
    id: 2,
    icon: TrendingUp,
    value: "458K",
    change: "+5%",
    label: "Toplam Tıp Başvurusu",
    color: "green",
  },
  {
    id: 3,
    icon: Users,
    value: "2.8M",
    change: "-2%",
    label: "YKS Adayı Sayısı",
    color: "purple",
  },
  {
    id: 4,
    icon: BarChart3,
    value: "324",
    change: "+15",
    label: "Yeni Açılan Bölümler",
    color: "pink",
  },
]

const colorClasses = {
  blue: {
    bg: "bg-neon-blue/15",
    ring: "ring-neon-blue/40",
    text: "text-neon-blue",
    icon: "text-neon-blue",
    change: "text-neon-blue",
  },
  green: {
    bg: "bg-neon-green/15",
    ring: "ring-neon-green/40",
    text: "text-neon-green",
    icon: "text-neon-green",
    change: "text-neon-green",
  },
  purple: {
    bg: "bg-neon-purple/15",
    ring: "ring-neon-purple/40",
    text: "text-neon-purple",
    icon: "text-neon-purple",
    change: "text-neon-purple",
  },
  pink: {
    bg: "bg-neon-pink/15",
    ring: "ring-neon-pink/40",
    text: "text-neon-pink",
    icon: "text-neon-pink",
    change: "text-neon-pink",
  },
}

export function StatsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4 px-1">
        <h2 className="text-foreground text-lg font-semibold">{"Bugün'ün İstatistikleri"}</h2>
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
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {statsData.map((stat) => {
          const colors = colorClasses[stat.color]
          return (
            <div
              key={stat.id}
              className={`flex-shrink-0 w-[200px] rounded-3xl p-5 ${colors.bg} ring-2 ${colors.ring} snap-start transition-transform hover:scale-[1.02] active:scale-[0.98]`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-2xl ${colors.bg}`}>
                  <stat.icon className={`h-5 w-5 ${colors.icon}`} />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${colors.bg} ${colors.change}`}>
                  {stat.change}
                </span>
              </div>
              <p className={`text-3xl font-bold ${colors.text} mb-1`}>{stat.value}</p>
              <p className="text-muted-foreground text-sm leading-tight">{stat.label}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
