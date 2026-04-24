"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  ArrowLeft,
  Search,
  X,
  GraduationCap,
  ChevronRight,
  SlidersHorizontal,
  ChevronDown,
  Check,
  Filter,
} from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────
interface Department {
  id: string
  name: string
  score: number
  ranking: number
  quota: number
  language: "Turkce" | "Ingilizce"
  faculty: string
  scoreType: "SAY" | "EA" | "SOZ" | "DIL"
}

// ─── Mock Data Generator ──────────────────────────────────────────────────────
const faculties = [
  "Muhendislik Fakultesi",
  "Fen-Edebiyat Fakultesi",
  "Isletme Fakultesi",
  "Mimarlik Fakultesi",
  "Tip Fakultesi",
  "Hukuk Fakultesi",
  "Iletisim Fakultesi",
  "Egitim Fakultesi",
]

const departmentNames = [
  "Bilgisayar Muhendisligi",
  "Yazilim Muhendisligi",
  "Elektrik-Elektronik Muhendisligi",
  "Makine Muhendisligi",
  "Insaat Muhendisligi",
  "Endustri Muhendisligi",
  "Kimya Muhendisligi",
  "Biyomedikal Muhendisligi",
  "Mimarlik",
  "Ic Mimarlik",
  "Sehir ve Bolge Planlama",
  "Ekonomi",
  "Isletme",
  "Uluslararasi Iliskiler",
  "Psikoloji",
  "Sosyoloji",
  "Tarih",
  "Matematik",
  "Fizik",
  "Kimya",
  "Biyoloji",
  "Molekuler Biyoloji",
  "Tip",
  "Dis Hekimligi",
  "Eczacilik",
  "Hemsirelik",
  "Hukuk",
  "Iletisim",
  "Gazetecilik",
  "Halkla Iliskiler",
  "Gorsel Iletisim",
  "Ingilizce Ogretmenligi",
  "Matematik Ogretmenligi",
  "Fizik Ogretmenligi",
  "Turkce Ogretmenligi",
  "Okul Oncesi Ogretmenligi",
  "Gida Muhendisligi",
  "Cevre Muhendisligi",
  "Metalurji Muhendisligi",
  "Tekstil Muhendisligi",
]

const generateDepartments = (count: number): Department[] => {
  const departments: Department[] = []
  const scoreTypes: ("SAY" | "EA" | "SOZ" | "DIL")[] = ["SAY", "EA", "SOZ", "DIL"]
  const languages: ("Turkce" | "Ingilizce")[] = ["Turkce", "Ingilizce"]

  for (let i = 0; i < count; i++) {
    const name = departmentNames[i % departmentNames.length]
    const suffix = i >= departmentNames.length ? ` (${Math.floor(i / departmentNames.length) + 1})` : ""
    
    departments.push({
      id: `dept-${i + 1}`,
      name: name + suffix,
      score: Math.round((350 + Math.random() * 150) * 10) / 10,
      ranking: Math.floor(500 + Math.random() * 50000),
      quota: Math.floor(30 + Math.random() * 170),
      language: languages[Math.random() > 0.7 ? 1 : 0],
      faculty: faculties[Math.floor(Math.random() * faculties.length)],
      scoreType: scoreTypes[Math.floor(Math.random() * scoreTypes.length)],
    })
  }

  return departments.sort((a, b) => b.score - a.score)
}

// ─── Universities Mock ────────────────────────────────────────────────────────
const universitiesData: Record<string, { name: string; shortName: string; totalDepartments: number }> = {
  itu: { name: "Istanbul Teknik Universitesi", shortName: "ITU", totalDepartments: 156 },
  boun: { name: "Bogazici Universitesi", shortName: "BU", totalDepartments: 89 },
  metu: { name: "Orta Dogu Teknik Universitesi", shortName: "ODTU", totalDepartments: 142 },
  hacettepe: { name: "Hacettepe Universitesi", shortName: "HU", totalDepartments: 234 },
  ankara: { name: "Ankara Universitesi", shortName: "AU", totalDepartments: 312 },
}

// ─── Constants ────────────────────────────────────────────────────────────────
const ITEMS_PER_PAGE = 20
const SCORE_TYPES = ["Tumu", "SAY", "EA", "SOZ", "DIL"] as const
const LANGUAGES = ["Tumu", "Turkce", "Ingilizce"] as const

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function UniversityDepartmentsPage() {
  const params = useParams()
  const universityId = (params.id as string) || "itu"
  const university = universitiesData[universityId] || universitiesData.itu

  // Generate all departments once
  const allDepartments = useMemo(() => generateDepartments(university.totalDepartments), [university.totalDepartments])

  // State
  const [searchQuery, setSearchQuery] = useState("")
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)
  const [isLoading, setIsLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [scoreTypeFilter, setScoreTypeFilter] = useState<typeof SCORE_TYPES[number]>("Tumu")
  const [languageFilter, setLanguageFilter] = useState<typeof LANGUAGES[number]>("Tumu")
  const [facultyFilter, setFacultyFilter] = useState<string>("Tumu")
  const [sortBy, setSortBy] = useState<"score" | "ranking" | "quota" | "name">("score")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  // Available faculties from data
  const availableFaculties = useMemo(() => {
    const set = new Set(allDepartments.map(d => d.faculty))
    return ["Tumu", ...Array.from(set).sort()]
  }, [allDepartments])

  // Filtered & sorted departments
  const filteredDepartments = useMemo(() => {
    let result = [...allDepartments]

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(d => d.name.toLowerCase().includes(q) || d.faculty.toLowerCase().includes(q))
    }

    // Score type filter
    if (scoreTypeFilter !== "Tumu") {
      result = result.filter(d => d.scoreType === scoreTypeFilter)
    }

    // Language filter
    if (languageFilter !== "Tumu") {
      result = result.filter(d => d.language === languageFilter)
    }

    // Faculty filter
    if (facultyFilter !== "Tumu") {
      result = result.filter(d => d.faculty === facultyFilter)
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0
      if (sortBy === "score") cmp = a.score - b.score
      else if (sortBy === "ranking") cmp = a.ranking - b.ranking
      else if (sortBy === "quota") cmp = a.quota - b.quota
      else cmp = a.name.localeCompare(b.name)
      return sortOrder === "desc" ? -cmp : cmp
    })

    return result
  }, [allDepartments, searchQuery, scoreTypeFilter, languageFilter, facultyFilter, sortBy, sortOrder])

  const visibleDepartments = filteredDepartments.slice(0, visibleCount)
  const hasMore = visibleCount < filteredDepartments.length

  const handleLoadMore = async () => {
    setIsLoading(true)
    // Simulate network delay
    await new Promise(r => setTimeout(r, 500))
    setVisibleCount(prev => Math.min(prev + ITEMS_PER_PAGE, filteredDepartments.length))
    setIsLoading(false)
  }

  const clearFilters = () => {
    setScoreTypeFilter("Tumu")
    setLanguageFilter("Tumu")
    setFacultyFilter("Tumu")
    setSortBy("score")
    setSortOrder("desc")
  }

  const activeFilterCount = [
    scoreTypeFilter !== "Tumu",
    languageFilter !== "Tumu",
    facultyFilter !== "Tumu",
  ].filter(Boolean).length

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link
            href={`/university/${universityId}`}
            className="p-2 rounded-full bg-secondary/50 text-foreground hover:bg-secondary transition-colors flex-shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="text-base font-bold text-foreground truncate">{university.name}</h1>
            <p className="text-xs text-muted-foreground">
              {filteredDepartments.length} bolum listeleniyor
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Bolum veya fakulte ara..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setVisibleCount(ITEMS_PER_PAGE)
              }}
              className="w-full h-11 pl-11 pr-11 rounded-full bg-secondary/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-neon-blue/50 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-secondary transition-colors"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Toggle & Quick Chips */}
        <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium transition-all ${
              showFilters || activeFilterCount > 0
                ? "bg-neon-blue/20 border-neon-blue/50 text-neon-blue"
                : "bg-secondary/50 border-border/50 text-muted-foreground"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtre
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-neon-blue text-background text-xs font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Quick score type chips */}
          {SCORE_TYPES.slice(1).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => {
                setScoreTypeFilter(scoreTypeFilter === type ? "Tumu" : type)
                setVisibleCount(ITEMS_PER_PAGE)
              }}
              className={`flex-shrink-0 px-3 py-2 rounded-full border text-sm font-medium transition-all ${
                scoreTypeFilter === type
                  ? "bg-neon-purple/20 border-neon-purple/50 text-neon-purple"
                  : "bg-secondary/50 border-border/50 text-muted-foreground"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="px-4 pb-4 pt-1 border-t border-border/30 space-y-3 bg-card/50">
            {/* Language */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block">Dil</label>
              <div className="flex gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setLanguageFilter(lang)
                      setVisibleCount(ITEMS_PER_PAGE)
                    }}
                    className={`px-3 py-2 rounded-full border text-sm font-medium transition-all ${
                      languageFilter === lang
                        ? "bg-neon-green/20 border-neon-green/50 text-neon-green"
                        : "bg-secondary/50 border-border/50 text-muted-foreground"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Faculty Dropdown */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block">Fakulte</label>
              <select
                value={facultyFilter}
                onChange={(e) => {
                  setFacultyFilter(e.target.value)
                  setVisibleCount(ITEMS_PER_PAGE)
                }}
                className="w-full h-11 px-4 rounded-full bg-secondary/50 border border-border/50 text-foreground text-sm focus:outline-none focus:border-neon-blue/50 transition-colors appearance-none cursor-pointer"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", backgroundSize: "1rem" }}
              >
                {availableFaculties.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block">Siralama</label>
              <div className="flex gap-2 flex-wrap">
                {([
                  { key: "score", label: "Puan" },
                  { key: "ranking", label: "Siralama" },
                  { key: "quota", label: "Kontenjan" },
                  { key: "name", label: "Isim" },
                ] as const).map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => {
                      if (sortBy === s.key) {
                        setSortOrder(sortOrder === "desc" ? "asc" : "desc")
                      } else {
                        setSortBy(s.key)
                        setSortOrder("desc")
                      }
                    }}
                    className={`flex items-center gap-1 px-3 py-2 rounded-full border text-sm font-medium transition-all ${
                      sortBy === s.key
                        ? "bg-neon-blue/20 border-neon-blue/50 text-neon-blue"
                        : "bg-secondary/50 border-border/50 text-muted-foreground"
                    }`}
                  >
                    {s.label}
                    {sortBy === s.key && (
                      <ChevronDown className={`h-3 w-3 transition-transform ${sortOrder === "asc" ? "rotate-180" : ""}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm text-neon-pink font-medium"
              >
                Filtreleri Temizle
              </button>
            )}
          </div>
        )}
      </header>

      {/* Department List */}
      <div className="flex-1 overflow-y-auto">
        {filteredDepartments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Filter className="h-12 w-12 mb-4 opacity-30" />
            <p className="text-base font-medium">Sonuc bulunamadi</p>
            <p className="text-sm mt-1">Arama kriterlerini degistirmeyi deneyin</p>
          </div>
        ) : (
          <div className="divide-y divide-border/30">
            {visibleDepartments.map((dept, index) => (
              <Link
                key={dept.id}
                href={`/department/${dept.id}`}
                className="flex items-center gap-3 px-4 py-4 hover:bg-secondary/30 transition-colors"
              >
                {/* Rank Badge */}
                <div className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-muted-foreground">{index + 1}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm truncate">{dept.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{dept.faculty}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-neon-green font-semibold">{dept.score} puan</span>
                    <span className="text-xs text-muted-foreground">#{dept.ranking.toLocaleString()}</span>
                    <span className="text-xs text-muted-foreground">{dept.quota} kisi</span>
                  </div>
                </div>

                {/* Tags & Arrow */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex flex-col gap-1 items-end">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      dept.scoreType === "SAY" ? "bg-neon-blue/20 text-neon-blue" :
                      dept.scoreType === "EA" ? "bg-neon-purple/20 text-neon-purple" :
                      dept.scoreType === "SOZ" ? "bg-neon-pink/20 text-neon-pink" :
                      "bg-neon-green/20 text-neon-green"
                    }`}>
                      {dept.scoreType}
                    </span>
                    {dept.language === "Ingilizce" && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-medium">
                        EN
                      </span>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Load More */}
        {hasMore && (
          <div className="px-4 py-6">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isLoading}
              className="w-full py-4 rounded-2xl bg-secondary/50 border border-border/50 text-foreground font-semibold text-sm hover:bg-secondary transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-neon-blue/30 border-t-neon-blue animate-spin" />
                  Yukleniyor...
                </>
              ) : (
                <>
                  Daha Fazla Yukle ({filteredDepartments.length - visibleCount} bolum kaldi)
                </>
              )}
            </button>
          </div>
        )}

        {/* End Message */}
        {!hasMore && filteredDepartments.length > 0 && (
          <div className="px-4 py-8 text-center">
            <p className="text-sm text-muted-foreground">
              Tum bolumler yuklendi ({filteredDepartments.length} bolum)
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
