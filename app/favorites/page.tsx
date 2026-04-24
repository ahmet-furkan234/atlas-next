"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  Heart, 
  Trash2, 
  MapPin, 
  SortAsc,
  Grid3X3,
  List,
  ChevronRight,
  GraduationCap,
  Building2,
  Swords,
  Check,
  X
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

interface FavoriteItem {
  id: string
  type: "department" | "university"
  name: string
  university?: string
  city: string
  score: number
  ranking: number
  addedAt: string
  tags: string[]
}

const initialFavorites: FavoriteItem[] = [
  {
    id: "1",
    type: "department",
    name: "Yazilim Muhendisligi",
    university: "Istanbul Teknik Universitesi",
    city: "Istanbul",
    score: 485.32,
    ranking: 12500,
    addedAt: "2 gun once",
    tags: ["Ingilizce", "Devlet"]
  },
  {
    id: "2",
    type: "department",
    name: "Bilgisayar Muhendisligi",
    university: "Bogazici Universitesi",
    city: "Istanbul",
    score: 498.45,
    ranking: 8200,
    addedAt: "3 gun once",
    tags: ["Ingilizce", "Devlet"]
  },
  {
    id: "3",
    type: "university",
    name: "ODTU",
    city: "Ankara",
    score: 0,
    ranking: 1,
    addedAt: "1 hafta once",
    tags: ["Devlet", "Kampus"]
  },
  {
    id: "4",
    type: "department",
    name: "Elektrik-Elektronik Muhendisligi",
    university: "ODTU",
    city: "Ankara",
    score: 472.18,
    ranking: 18500,
    addedAt: "1 hafta once",
    tags: ["Ingilizce", "Devlet"]
  },
  {
    id: "5",
    type: "department",
    name: "Endustri Muhendisligi",
    university: "Koc Universitesi",
    city: "Istanbul",
    score: 445.67,
    ranking: 32000,
    addedAt: "2 hafta once",
    tags: ["Ingilizce", "Vakif", "%50 Burs"]
  },
]

type SortOption = "date" | "score" | "ranking" | "name"
type FilterType = "all" | "department" | "university"
type ViewMode = "grid" | "list"

export default function FavoritesPage() {
  const router = useRouter()
  const [favorites, setFavorites] = useState<FavoriteItem[]>(initialFavorites)
  const [sortBy, setSortBy] = useState<SortOption>("date")
  const [filterType, setFilterType] = useState<FilterType>("all")
  const [viewMode, setViewMode] = useState<ViewMode>("list")
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [isSelectMode, setIsSelectMode] = useState(false)
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  const toggleSelectItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : prev.length < 2 ? [...prev, id] : prev
    )
  }

  const handleCompare = () => {
    if (selectedItems.length === 2) {
      router.push(`/compare?a=${selectedItems[0]}&b=${selectedItems[1]}`)
    }
  }

  const cancelSelectMode = () => {
    setIsSelectMode(false)
    setSelectedItems([])
  }

  const filteredFavorites = favorites
    .filter(item => filterType === "all" || item.type === filterType)
    .sort((a, b) => {
      switch (sortBy) {
        case "score":
          return b.score - a.score
        case "ranking":
          return a.ranking - b.ranking
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const removeFavorite = (id: string) => {
    setFavorites(prev => prev.filter(item => item.id !== id))
  }

  const departmentCount = favorites.filter(f => f.type === "department").length
  const universityCount = favorites.filter(f => f.type === "university").length

  return (
    <main className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Favorilerim</h1>
            <p className="text-sm text-muted-foreground">Kaydettigin bolum ve universiteler</p>
          </div>
          <div className="flex items-center gap-2">
            {isSelectMode ? (
              <button
                type="button"
                onClick={cancelSelectMode}
                className="p-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsSelectMode(true)}
                className="p-2 rounded-xl bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30 transition-colors"
                title="Karsilastirmak icin sec"
              >
                <Swords className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "list" ? "grid" : "list")}
              className="p-2 rounded-xl bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
            >
              {viewMode === "list" ? <Grid3X3 className="h-5 w-5" /> : <List className="h-5 w-5" />}
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="p-2 rounded-xl bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
              >
                <SortAsc className="h-5 w-5" />
              </button>
              {showSortMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-2xl shadow-xl overflow-hidden z-50">
                  {[
                    { value: "date", label: "Ekleme Tarihi" },
                    { value: "score", label: "Puan (Yuksek)" },
                    { value: "ranking", label: "Siralama (Iyi)" },
                    { value: "name", label: "Isim (A-Z)" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setSortBy(option.value as SortOption)
                        setShowSortMenu(false)
                      }}
                      className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                        sortBy === option.value
                          ? "bg-neon-pink/20 text-neon-pink"
                          : "text-foreground hover:bg-secondary/50"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3 mb-4">
          <div className="flex-1 bg-gradient-to-br from-neon-pink/20 to-neon-purple/10 rounded-2xl p-3 border border-neon-pink/30">
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-neon-pink" />
              <span className="text-xs text-muted-foreground">Toplam</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-1">{favorites.length}</p>
          </div>
          <div className="flex-1 bg-gradient-to-br from-neon-blue/20 to-neon-blue/5 rounded-2xl p-3 border border-neon-blue/30">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-neon-blue" />
              <span className="text-xs text-muted-foreground">Bolum</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-1">{departmentCount}</p>
          </div>
          <div className="flex-1 bg-gradient-to-br from-neon-purple/20 to-neon-purple/5 rounded-2xl p-3 border border-neon-purple/30">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-neon-purple" />
              <span className="text-xs text-muted-foreground">Universite</span>
            </div>
            <p className="text-2xl font-bold text-foreground mt-1">{universityCount}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {[
            { value: "all", label: "Tumu", count: favorites.length },
            { value: "department", label: "Bolumler", count: departmentCount },
            { value: "university", label: "Universiteler", count: universityCount },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilterType(tab.value as FilterType)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filterType === tab.value
                  ? "bg-neon-pink/20 text-neon-pink border border-neon-pink/50"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                filterType === tab.value ? "bg-neon-pink/30" : "bg-secondary"
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-4">
        {filteredFavorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-neon-pink/10 flex items-center justify-center mb-4">
              <Heart className="h-10 w-10 text-neon-pink/50" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Henuz favori yok</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Begendigi bolum ve universiteleri favorilere ekle
            </p>
            <p className="text-xs text-muted-foreground mb-6">
              Karsilastirmak icin once favori ekle
            </p>
            <Link
              href="/explore"
              className="px-6 py-3 bg-neon-pink text-background font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              Kesfetmeye Basla
            </Link>
          </div>
        ) : viewMode === "list" ? (
          <div className="flex flex-col gap-3">
            {filteredFavorites.map((item) => (
              <FavoriteCard 
                key={item.id} 
                item={item} 
                onRemove={removeFavorite}
                isSelectMode={isSelectMode}
                isSelected={selectedItems.includes(item.id)}
                onSelect={() => toggleSelectItem(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredFavorites.map((item) => (
              <FavoriteGridCard key={item.id} item={item} onRemove={removeFavorite} />
            ))}
          </div>
        )}
      </div>

      {/* Floating Compare Button */}
      {isSelectMode && selectedItems.length > 0 && (
        <div className="fixed bottom-24 left-4 right-4 z-40">
          <button
            type="button"
            onClick={handleCompare}
            disabled={selectedItems.length !== 2}
            className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
              selectedItems.length === 2
                ? "bg-gradient-to-r from-neon-purple to-neon-pink text-white shadow-lg shadow-neon-purple/30"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <Swords className="w-5 h-5" />
            {selectedItems.length === 2 
              ? "Karsilastir" 
              : `${selectedItems.length}/2 Secildi`}
          </button>
        </div>
      )}

      <BottomNavigation />
    </main>
  )
}

interface FavoriteCardProps {
  item: FavoriteItem
  onRemove: (id: string) => void
  isSelectMode?: boolean
  isSelected?: boolean
  onSelect?: () => void
}

function FavoriteCard({ item, onRemove, isSelectMode, isSelected, onSelect }: FavoriteCardProps) {
  const [isRemoving, setIsRemoving] = useState(false)

  const handleRemove = () => {
    setIsRemoving(true)
    setTimeout(() => onRemove(item.id), 300)
  }

  return (
    <div 
      className={`relative bg-card border rounded-3xl p-4 transition-all duration-300 ${
        isRemoving ? "opacity-0 scale-95 -translate-x-full" : ""
      } ${isSelected ? "border-neon-purple ring-2 ring-neon-purple/30" : "border-border/50"}`}
      onClick={isSelectMode ? onSelect : undefined}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox for select mode */}
        {isSelectMode && (
          <button
            type="button"
            onClick={onSelect}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              isSelected 
                ? "bg-neon-purple border-neon-purple" 
                : "border-muted-foreground/50 hover:border-neon-purple/50"
            }`}
          >
            {isSelected && <Check className="w-4 h-4 text-white" />}
          </button>
        )}
        
        {/* Icon */}
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
          item.type === "department" 
            ? "bg-gradient-to-br from-neon-blue/30 to-neon-purple/20" 
            : "bg-gradient-to-br from-neon-purple/30 to-neon-pink/20"
        }`}>
          {item.type === "department" ? (
            <GraduationCap className="h-6 w-6 text-neon-blue" />
          ) : (
            <Building2 className="h-6 w-6 text-neon-purple" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-foreground truncate">{item.name}</h3>
          {item.university && (
            <p className="text-sm text-muted-foreground truncate">{item.university}</p>
          )}
          <div className="flex items-center gap-2 mt-1">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {item.city}
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{item.addedAt}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={handleRemove}
            className="p-2 rounded-xl text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
          <Link href={item.type === "department" ? `/department/${item.id}` : `/university/${item.id}`}>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
        </div>
      </div>

      {/* Tags & Stats */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
        <div className="flex flex-wrap gap-1">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs font-medium bg-secondary/50 text-muted-foreground rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        {item.type === "department" && (
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Puan</p>
              <p className="text-sm font-bold text-neon-green">{item.score.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Siralama</p>
              <p className="text-sm font-bold text-neon-blue">{item.ranking.toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>

      {/* Favorite indicator */}
      <div className="absolute -top-1 -right-1">
        <div className="w-6 h-6 bg-neon-pink rounded-full flex items-center justify-center shadow-lg shadow-neon-pink/30">
          <Heart className="h-3 w-3 text-white fill-white" />
        </div>
      </div>
    </div>
  )
}

function FavoriteGridCard({ item, onRemove }: { item: FavoriteItem; onRemove: (id: string) => void }) {
  const [isRemoving, setIsRemoving] = useState(false)

  const handleRemove = () => {
    setIsRemoving(true)
    setTimeout(() => onRemove(item.id), 300)
  }

  return (
    <div className={`relative bg-card border border-border/50 rounded-3xl p-4 transition-all duration-300 ${
      isRemoving ? "opacity-0 scale-95" : ""
    }`}>
      {/* Icon */}
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${
        item.type === "department" 
          ? "bg-gradient-to-br from-neon-blue/30 to-neon-purple/20" 
          : "bg-gradient-to-br from-neon-purple/30 to-neon-pink/20"
      }`}>
        {item.type === "department" ? (
          <GraduationCap className="h-6 w-6 text-neon-blue" />
        ) : (
          <Building2 className="h-6 w-6 text-neon-purple" />
        )}
      </div>

      {/* Content */}
      <h3 className="font-bold text-foreground text-sm line-clamp-2 mb-1">{item.name}</h3>
      {item.university && (
        <p className="text-xs text-muted-foreground truncate mb-2">{item.university}</p>
      )}

      <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
        <MapPin className="h-3 w-3" />
        {item.city}
      </div>

      {/* Stats */}
      {item.type === "department" && (
        <div className="flex gap-2">
          <div className="flex-1 bg-neon-green/10 rounded-xl px-2 py-1 text-center">
            <p className="text-xs font-bold text-neon-green">{item.score.toFixed(0)}</p>
          </div>
          <div className="flex-1 bg-neon-blue/10 rounded-xl px-2 py-1 text-center">
            <p className="text-xs font-bold text-neon-blue">{(item.ranking / 1000).toFixed(0)}K</p>
          </div>
        </div>
      )}

      {/* Remove button */}
      <button
        type="button"
        onClick={handleRemove}
        className="absolute top-2 right-2 p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors"
      >
        <Trash2 className="h-4 w-4" />
      </button>

      {/* Favorite indicator */}
      <div className="absolute -top-1 -left-1">
        <div className="w-5 h-5 bg-neon-pink rounded-full flex items-center justify-center shadow-lg shadow-neon-pink/30">
          <Heart className="h-2.5 w-2.5 text-white fill-white" />
        </div>
      </div>

      {/* Link overlay */}
      <Link 
        href={item.type === "department" ? `/department/${item.id}` : `/university/${item.id}`}
        className="absolute inset-0 rounded-3xl"
      />
    </div>
  )
}
