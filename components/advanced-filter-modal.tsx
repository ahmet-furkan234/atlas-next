"use client"

import React, { useState } from "react"
import { MapPin, TrendingUp, Award, Building2, Globe, GraduationCap, RotateCcw } from "lucide-react"
import { BottomSheet } from "./bottom-sheet"

interface FilterState {
  cities: string[]
  scoreRange: [number, number]
  rankingRange: [number, number]
  universityTypes: string[]
  languages: string[]
  scholarships: string[]
}

interface AdvancedFilterModalProps {
  isOpen: boolean
  onClose: () => void
  onApply: (filters: FilterState) => void
  initialFilters?: Partial<FilterState>
}

const cities = [
  "Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", 
  "Konya", "Eskisehir", "Kayseri", "Trabzon", "Adana"
]

const universityTypes = [
  { id: "state", label: "Devlet" },
  { id: "private", label: "Vakif" },
]

const languages = [
  { id: "turkish", label: "Turkce" },
  { id: "english", label: "Ingilizce" },
  { id: "german", label: "Almanca" },
  { id: "mixed", label: "%30 Ingilizce" },
]

const scholarships = [
  { id: "full", label: "%100 Burs" },
  { id: "75", label: "%75 Burs" },
  { id: "50", label: "%50 Burs" },
  { id: "25", label: "%25 Burs" },
  { id: "none", label: "Burssuz" },
]

const scorePresets = [
  { label: "Tumu", min: 0, max: 500 },
  { label: "400+", min: 400, max: 500 },
  { label: "350-400", min: 350, max: 400 },
  { label: "300-350", min: 300, max: 350 },
  { label: "250-300", min: 250, max: 300 },
  { label: "< 250", min: 0, max: 250 },
]

const rankingPresets = [
  { label: "Tumu", min: 0, max: 1000000 },
  { label: "Ilk 10K", min: 0, max: 10000 },
  { label: "10K-50K", min: 10000, max: 50000 },
  { label: "50K-100K", min: 50000, max: 100000 },
  { label: "100K-200K", min: 100000, max: 200000 },
  { label: "200K+", min: 200000, max: 1000000 },
]

const defaultFilters: FilterState = {
  cities: [],
  scoreRange: [0, 500],
  rankingRange: [0, 1000000],
  universityTypes: [],
  languages: [],
  scholarships: [],
}

export function AdvancedFilterModal({ 
  isOpen, 
  onClose, 
  onApply,
  initialFilters 
}: AdvancedFilterModalProps) {
  const [filters, setFilters] = useState<FilterState>({
    ...defaultFilters,
    ...initialFilters,
  })

  const toggleArrayItem = (key: keyof FilterState, item: string) => {
    const currentArray = filters[key] as string[]
    if (currentArray.includes(item)) {
      setFilters({
        ...filters,
        [key]: currentArray.filter((i) => i !== item),
      })
    } else {
      setFilters({
        ...filters,
        [key]: [...currentArray, item],
      })
    }
  }

  const setScoreRange = (min: number, max: number) => {
    setFilters({ ...filters, scoreRange: [min, max] })
  }

  const setRankingRange = (min: number, max: number) => {
    setFilters({ ...filters, rankingRange: [min, max] })
  }

  const resetFilters = () => {
    setFilters(defaultFilters)
  }

  const handleApply = () => {
    onApply(filters)
    onClose()
  }

  const activeFilterCount = 
    filters.cities.length +
    filters.universityTypes.length +
    filters.languages.length +
    filters.scholarships.length +
    (filters.scoreRange[0] !== 0 || filters.scoreRange[1] !== 500 ? 1 : 0) +
    (filters.rankingRange[0] !== 0 || filters.rankingRange[1] !== 1000000 ? 1 : 0)

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Gelismis Filtreler">
      <div className="px-5 py-4 space-y-6 pb-32">
        {/* City Section */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-neon-blue/20">
              <MapPin className="h-4 w-4 text-neon-blue" />
            </div>
            <h3 className="font-bold text-foreground">Sehir</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => {
              const isSelected = filters.cities.includes(city)
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => toggleArrayItem("cities", city)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-neon-blue text-background shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {city}
                </button>
              )
            })}
          </div>
        </section>

        {/* Score Range Section */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-neon-green/20">
              <TrendingUp className="h-4 w-4 text-neon-green" />
            </div>
            <h3 className="font-bold text-foreground">Puan Araligi</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {scorePresets.map((preset) => {
              const isSelected = 
                filters.scoreRange[0] === preset.min && 
                filters.scoreRange[1] === preset.max
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setScoreRange(preset.min, preset.max)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-neon-green text-background shadow-[0_0_15px_rgba(132,204,22,0.5)]"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Ranking Range Section */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-neon-purple/20">
              <Award className="h-4 w-4 text-neon-purple" />
            </div>
            <h3 className="font-bold text-foreground">Siralama Araligi</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {rankingPresets.map((preset) => {
              const isSelected = 
                filters.rankingRange[0] === preset.min && 
                filters.rankingRange[1] === preset.max
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setRankingRange(preset.min, preset.max)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-neon-purple text-background shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
        </section>

        {/* University Type Section */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-neon-pink/20">
              <Building2 className="h-4 w-4 text-neon-pink" />
            </div>
            <h3 className="font-bold text-foreground">Universite Turu</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {universityTypes.map((type) => {
              const isSelected = filters.universityTypes.includes(type.id)
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => toggleArrayItem("universityTypes", type.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-neon-pink text-background shadow-[0_0_15px_rgba(236,72,153,0.5)]"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {type.label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Language Section */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-cyan-500/20">
              <Globe className="h-4 w-4 text-cyan-400" />
            </div>
            <h3 className="font-bold text-foreground">Ogretim Dili</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => {
              const isSelected = filters.languages.includes(lang.id)
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => toggleArrayItem("languages", lang.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-cyan-500 text-background shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {lang.label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Scholarship Section */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-amber-500/20">
              <GraduationCap className="h-4 w-4 text-amber-400" />
            </div>
            <h3 className="font-bold text-foreground">Burs Orani</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {scholarships.map((scholarship) => {
              const isSelected = filters.scholarships.includes(scholarship.id)
              return (
                <button
                  key={scholarship.id}
                  type="button"
                  onClick={() => toggleArrayItem("scholarships", scholarship.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-amber-500 text-background shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {scholarship.label}
                </button>
              )
            })}
          </div>
        </section>
      </div>

      {/* Sticky Bottom Actions */}
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-card/95 backdrop-blur-lg border-t border-border/50">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-secondary text-muted-foreground hover:bg-secondary/80 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="text-sm font-medium">Sifirla</span>
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full bg-neon-blue text-background font-bold text-base shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.7)] transition-all active:scale-[0.98]"
          >
            Filtreleri Uygula
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-background/20 text-sm">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </BottomSheet>
  )
}
