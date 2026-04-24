"use client"

import React, { useState } from "react"
import { SlidersHorizontal, X } from "lucide-react"
import { AdvancedFilterModal } from "@/components/advanced-filter-modal"
import { BottomNavigation } from "@/components/bottom-navigation"

interface FilterState {
  cities: string[]
  scoreRange: [number, number]
  rankingRange: [number, number]
  universityTypes: string[]
  languages: string[]
  scholarships: string[]
}

export default function FiltersPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [appliedFilters, setAppliedFilters] = useState<FilterState | null>(null)

  const handleApplyFilters = (filters: FilterState) => {
    setAppliedFilters(filters)
  }

  const clearFilter = (key: keyof FilterState, value?: string) => {
    if (!appliedFilters) return
    
    if (key === "scoreRange") {
      setAppliedFilters({ ...appliedFilters, scoreRange: [0, 500] })
    } else if (key === "rankingRange") {
      setAppliedFilters({ ...appliedFilters, rankingRange: [0, 1000000] })
    } else if (value) {
      const currentArray = appliedFilters[key] as string[]
      setAppliedFilters({
        ...appliedFilters,
        [key]: currentArray.filter((v) => v !== value),
      })
    }
  }

  const hasActiveFilters = appliedFilters && (
    appliedFilters.cities.length > 0 ||
    appliedFilters.universityTypes.length > 0 ||
    appliedFilters.languages.length > 0 ||
    appliedFilters.scholarships.length > 0 ||
    appliedFilters.scoreRange[0] !== 0 ||
    appliedFilters.scoreRange[1] !== 500 ||
    appliedFilters.rankingRange[0] !== 0 ||
    appliedFilters.rankingRange[1] !== 1000000
  )

  return (
    <main className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50 px-5 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Filtreler Demo</h1>
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-neon-blue/20 text-neon-blue font-medium transition-all hover:bg-neon-blue/30"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filtrele</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-neon-green" />
            )}
          </button>
        </div>
      </header>

      <div className="px-5 py-6 space-y-6">
        {/* Active Filters Display */}
        {hasActiveFilters && (
          <section className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">Aktif Filtreler</h2>
            <div className="flex flex-wrap gap-2">
              {/* Cities */}
              {appliedFilters.cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => clearFilter("cities", city)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-blue/20 text-neon-blue text-sm font-medium"
                >
                  {city}
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
              
              {/* Score Range */}
              {(appliedFilters.scoreRange[0] !== 0 || appliedFilters.scoreRange[1] !== 500) && (
                <button
                  type="button"
                  onClick={() => clearFilter("scoreRange")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-green/20 text-neon-green text-sm font-medium"
                >
                  Puan: {appliedFilters.scoreRange[0]}-{appliedFilters.scoreRange[1]}
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              
              {/* Ranking Range */}
              {(appliedFilters.rankingRange[0] !== 0 || appliedFilters.rankingRange[1] !== 1000000) && (
                <button
                  type="button"
                  onClick={() => clearFilter("rankingRange")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-purple/20 text-neon-purple text-sm font-medium"
                >
                  Siralama: {appliedFilters.rankingRange[0].toLocaleString()}-{appliedFilters.rankingRange[1].toLocaleString()}
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              
              {/* University Types */}
              {appliedFilters.universityTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => clearFilter("universityTypes", type)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-pink/20 text-neon-pink text-sm font-medium"
                >
                  {type === "state" ? "Devlet" : "Vakif"}
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
              
              {/* Languages */}
              {appliedFilters.languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => clearFilter("languages", lang)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium"
                >
                  {lang === "turkish" ? "Turkce" : lang === "english" ? "Ingilizce" : lang === "german" ? "Almanca" : "%30 Ingilizce"}
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
              
              {/* Scholarships */}
              {appliedFilters.scholarships.map((scholarship) => (
                <button
                  key={scholarship}
                  type="button"
                  onClick={() => clearFilter("scholarships", scholarship)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-sm font-medium"
                >
                  {scholarship === "full" ? "%100 Burs" : scholarship === "75" ? "%75 Burs" : scholarship === "50" ? "%50 Burs" : scholarship === "25" ? "%25 Burs" : "Burssuz"}
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Placeholder Content */}
        <section className="space-y-4">
          <div className="p-6 rounded-3xl bg-card border border-border/50 text-center">
            <SlidersHorizontal className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-lg font-bold text-foreground mb-2">Gelismis Filtreler</h2>
            <p className="text-muted-foreground text-sm mb-4">
              Filtrele butonuna tiklayarak bottom sheet olarak acilan gelismis filtre modalini gorebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => setIsFilterOpen(true)}
              className="px-6 py-3 rounded-full bg-neon-blue text-background font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all"
            >
              Filtreleri Ac
            </button>
          </div>

          {/* Filter Summary Card */}
          {hasActiveFilters && (
            <div className="p-5 rounded-3xl bg-card border border-border/50">
              <h3 className="font-bold text-foreground mb-3">Filtre Ozeti</h3>
              <div className="space-y-2 text-sm">
                {appliedFilters.cities.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sehirler:</span>
                    <span className="text-foreground font-medium">{appliedFilters.cities.join(", ")}</span>
                  </div>
                )}
                {(appliedFilters.scoreRange[0] !== 0 || appliedFilters.scoreRange[1] !== 500) && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Puan Araligi:</span>
                    <span className="text-foreground font-medium">{appliedFilters.scoreRange[0]} - {appliedFilters.scoreRange[1]}</span>
                  </div>
                )}
                {(appliedFilters.rankingRange[0] !== 0 || appliedFilters.rankingRange[1] !== 1000000) && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Siralama:</span>
                    <span className="text-foreground font-medium">{appliedFilters.rankingRange[0].toLocaleString()} - {appliedFilters.rankingRange[1].toLocaleString()}</span>
                  </div>
                )}
                {appliedFilters.universityTypes.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Universite Turu:</span>
                    <span className="text-foreground font-medium">
                      {appliedFilters.universityTypes.map(t => t === "state" ? "Devlet" : "Vakif").join(", ")}
                    </span>
                  </div>
                )}
                {appliedFilters.languages.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dil:</span>
                    <span className="text-foreground font-medium">
                      {appliedFilters.languages.length} secim
                    </span>
                  </div>
                )}
                {appliedFilters.scholarships.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Burs:</span>
                    <span className="text-foreground font-medium">
                      {appliedFilters.scholarships.length} secim
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Advanced Filter Modal */}
      <AdvancedFilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
        initialFilters={appliedFilters || undefined}
      />

      <BottomNavigation />
    </main>
  )
}
