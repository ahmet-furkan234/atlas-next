"use client"

import { useState, useMemo } from "react"
import { SearchBar } from "@/components/search-bar"
import { FilterChips } from "@/components/filter-chips"
import { UniversityCard, type UniversityData } from "@/components/university-card"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import Loading from "./loading"

const universitiesData: UniversityData[] = [
  {
    id: 1,
    name: "Boğaziçi Üniversitesi",
    department: "Bilgisayar Mühendisliği",
    city: "İstanbul",
    type: "state",
    score: 485,
    ranking: 1,
    logoInitials: "BÜ",
    logoColor: "blue",
    isFavorite: true,
  },
  {
    id: 2,
    name: "ODTÜ",
    department: "Elektrik-Elektronik Mühendisliği",
    city: "Ankara",
    type: "state",
    score: 472,
    ranking: 3,
    logoInitials: "OD",
    logoColor: "purple",
    isFavorite: false,
  },
  {
    id: 3,
    name: "İTÜ",
    department: "Makine Mühendisliği",
    city: "İstanbul",
    type: "state",
    score: 458,
    ranking: 5,
    logoInitials: "İT",
    logoColor: "green",
    isFavorite: true,
  },
  {
    id: 4,
    name: "Hacettepe Üniversitesi",
    department: "Tıp Fakültesi",
    city: "Ankara",
    type: "state",
    score: 495,
    ranking: 2,
    logoInitials: "HÜ",
    logoColor: "pink",
    isFavorite: false,
  },
  {
    id: 5,
    name: "Koç Üniversitesi",
    department: "Hukuk Fakültesi",
    city: "İstanbul",
    type: "private",
    score: 445,
    ranking: 8,
    logoInitials: "KÜ",
    logoColor: "blue",
    isFavorite: false,
  },
  {
    id: 6,
    name: "Sabancı Üniversitesi",
    department: "İşletme",
    city: "İstanbul",
    type: "private",
    score: 432,
    ranking: 12,
    logoInitials: "SÜ",
    logoColor: "purple",
    isFavorite: false,
  },
  {
    id: 7,
    name: "Bilkent Üniversitesi",
    department: "Bilgisayar Mühendisliği",
    city: "Ankara",
    type: "private",
    score: 455,
    ranking: 6,
    logoInitials: "Bİ",
    logoColor: "green",
    isFavorite: true,
  },
  {
    id: 8,
    name: "Ege Üniversitesi",
    department: "Tıp Fakültesi",
    city: "İzmir",
    type: "state",
    score: 478,
    ranking: 4,
    logoInitials: "EÜ",
    logoColor: "pink",
    isFavorite: false,
  },
  {
    id: 9,
    name: "Yıldız Teknik Üniversitesi",
    department: "İnşaat Mühendisliği",
    city: "İstanbul",
    type: "state",
    score: 398,
    ranking: 25,
    logoInitials: "YT",
    logoColor: "blue",
    isFavorite: false,
  },
  {
    id: 10,
    name: "Ankara Üniversitesi",
    department: "Hukuk Fakültesi",
    city: "Ankara",
    type: "state",
    score: 425,
    ranking: 15,
    logoInitials: "AÜ",
    logoColor: "purple",
    isFavorite: false,
  },
]

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [favorites, setFavorites] = useState<number[]>([1, 3, 7])
  const searchParams = useSearchParams()

  const handleFilterToggle = (filterId: string) => {
    setSelectedFilters((prev) => (prev.includes(filterId) ? prev.filter((f) => f !== filterId) : [...prev, filterId]))
  }

  const handleFavoriteToggle = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const filteredUniversities = useMemo(() => {
    let results = universitiesData.map((uni) => ({
      ...uni,
      isFavorite: favorites.includes(uni.id),
    }))

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      results = results.filter(
        (uni) =>
          uni.name.toLowerCase().includes(query) ||
          uni.department.toLowerCase().includes(query) ||
          uni.city.toLowerCase().includes(query)
      )
    }

    // Apply chip filters
    if (selectedFilters.length > 0) {
      results = results.filter((uni) => {
        return selectedFilters.some((filter) => {
          switch (filter) {
            case "engineering":
              return uni.department.toLowerCase().includes("mühendislik")
            case "medicine":
              return uni.department.toLowerCase().includes("tıp")
            case "istanbul":
              return uni.city === "İstanbul"
            case "ankara":
              return uni.city === "Ankara"
            case "state":
              return uni.type === "state"
            case "private":
              return uni.type === "private"
            case "law":
              return uni.department.toLowerCase().includes("hukuk")
            case "business":
              return uni.department.toLowerCase().includes("işletme")
            default:
              return true
          }
        })
      })
    }

    return results
  }, [searchQuery, selectedFilters, favorites])

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl px-4 pt-6 pb-4">
        <h1 className="text-2xl font-bold text-foreground mb-4">Keşfet</h1>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <div className="mt-4">
          <FilterChips selectedFilters={selectedFilters} onFilterToggle={handleFilterToggle} />
        </div>
      </header>

      {/* Results Count */}
      <div className="px-4 py-2">
        <p className="text-muted-foreground text-sm">
          <span className="text-neon-blue font-semibold">{filteredUniversities.length}</span> sonuç bulundu
        </p>
      </div>

      {/* University List */}
      <main className="px-4">
        <Suspense fallback={<Loading />}>
          <div className="flex flex-col gap-3">
            {filteredUniversities.map((university) => (
              <UniversityCard key={university.id} university={university} onFavoriteToggle={handleFavoriteToggle} />
            ))}
          </div>

          {filteredUniversities.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                <span className="text-3xl text-muted-foreground">?</span>
              </div>
              <p className="text-muted-foreground text-lg mb-2">Sonuç bulunamadı</p>
              <p className="text-muted-foreground/70 text-sm">Farklı anahtar kelimeler veya filtreler deneyin</p>
            </div>
          )}
        </Suspense>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
