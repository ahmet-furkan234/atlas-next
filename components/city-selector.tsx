"use client"

import React, { useState, useEffect } from "react"
import { Check, X, Search, Plus } from "lucide-react"

// All 81 cities of Turkey
const allCities = [
  "Adana", "Adiyaman", "Afyonkarahisar", "Agri", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
  "Aydin", "Balikesir", "Bartin", "Batman", "Bayburt", "Bilecik", "Bingol", "Bitlis", "Bolu", "Burdur",
  "Bursa", "Canakkale", "Cankiri", "Corum", "Denizli", "Diyarbakir", "Duzce", "Edirne", "Elazig", "Erzincan",
  "Erzurum", "Eskisehir", "Gaziantep", "Giresun", "Gumushane", "Hakkari", "Hatay", "Igdir", "Isparta", "Istanbul",
  "Izmir", "Kahramanmaras", "Karabuk", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kilis", "Kirikkale", "Kirklareli",
  "Kirsehir", "Kocaeli", "Konya", "Kutahya", "Malatya", "Manisa", "Mardin", "Mersin", "Mugla", "Mus",
  "Nevsehir", "Nigde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Sanliurfa", "Siirt", "Sinop",
  "Sirnak", "Sivas", "Tekirdag", "Tokat", "Trabzon", "Tunceli", "Usak", "Van", "Yalova", "Yozgat", "Zonguldak"
]

interface CitySelectorProps {
  selectedCities: string[]
  onCitiesChange: (cities: string[]) => void
}

export function CitySelector({ selectedCities, onCitiesChange }: CitySelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [tempSelection, setTempSelection] = useState<string[]>(selectedCities)

  useEffect(() => {
    if (isOpen) {
      setTempSelection(selectedCities)
    }
  }, [isOpen, selectedCities])

  const filteredCities = allCities.filter(city =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleCity = (city: string) => {
    setTempSelection(prev =>
      prev.includes(city)
        ? prev.filter(c => c !== city)
        : [...prev, city]
    )
  }

  const handleApply = () => {
    onCitiesChange(tempSelection)
    setIsOpen(false)
  }

  const handleClear = () => {
    setTempSelection([])
  }

  const removeCity = (city: string) => {
    onCitiesChange(selectedCities.filter(c => c !== city))
  }

  // Max chips to show in collapsed state
  const maxVisibleChips = 6
  const visibleCities = selectedCities.slice(0, maxVisibleChips)
  const hasMore = selectedCities.length > maxVisibleChips

  return (
    <>
      {/* Collapsed State Card */}
      <div className="bg-card rounded-3xl border border-border p-4">
        <h3 className="text-foreground font-bold text-base mb-1">Tercih Edilen Sehirler</h3>
        <p className="text-muted-foreground text-xs mb-3">Birden fazla sehir secebilirsin</p>
        
        <div className="flex flex-wrap gap-2">
          {/* Selected City Chips */}
          {visibleCities.map(city => (
            <button
              key={city}
              type="button"
              onClick={() => removeCity(city)}
              className="group px-3 py-1.5 rounded-full border text-sm font-medium
                bg-neon-purple/20 border-neon-purple text-neon-purple
                shadow-[0_0_8px_rgba(168,85,247,0.3)]
                transition-all duration-200 active:scale-95
                flex items-center gap-1.5"
            >
              <Check className="h-3 w-3" />
              {city}
              <X className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
          
          {/* Show count if more cities */}
          {hasMore && (
            <span className="px-3 py-1.5 rounded-full bg-secondary/50 text-muted-foreground text-sm font-medium">
              +{selectedCities.length - maxVisibleChips} daha
            </span>
          )}
          
          {/* Add More Button */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="px-3 py-1.5 rounded-full border border-dashed border-neon-purple/50 text-neon-purple text-sm font-medium
              hover:bg-neon-purple/10 hover:border-neon-purple
              transition-all duration-200 active:scale-95
              flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" />
            Daha Fazla
          </button>
        </div>
      </div>

      {/* Bottom Sheet Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Sheet */}
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] bg-card rounded-t-3xl border-t border-neon-purple/30 animate-in slide-in-from-bottom duration-300 flex flex-col">
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 rounded-full bg-muted" />
            </div>
            
            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-4">
              <h2 className="text-xl font-bold text-foreground">Sehir Sec</h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-secondary/50 transition-colors"
              >
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            
            {/* Search Input */}
            <div className="px-5 pb-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Sehir ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-secondary/50 border border-border
                    text-foreground placeholder:text-muted-foreground
                    focus:outline-none focus:border-neon-purple focus:ring-2 focus:ring-neon-purple/20
                    transition-all"
                />
              </div>
            </div>
            
            {/* Selected Count Badge */}
            {tempSelection.length > 0 && (
              <div className="px-5 pb-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-neon-purple/20 text-neon-purple text-sm font-medium">
                  {tempSelection.length} sehir secildi
                </span>
              </div>
            )}
            
            {/* City List */}
            <div className="flex-1 overflow-y-auto px-5 pb-4">
              <div className="grid grid-cols-2 gap-2">
                {filteredCities.map(city => {
                  const isSelected = tempSelection.includes(city)
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => toggleCity(city)}
                      className={`
                        px-4 py-3 rounded-2xl border text-sm font-medium text-left
                        transition-all duration-200 active:scale-[0.98]
                        flex items-center justify-between
                        ${isSelected 
                          ? "bg-neon-purple/20 border-neon-purple text-neon-purple shadow-[0_0_12px_rgba(168,85,247,0.3)]" 
                          : "bg-secondary/30 border-border text-foreground hover:border-neon-purple/50"
                        }
                      `}
                    >
                      <span>{city}</span>
                      {isSelected && <Check className="h-4 w-4 flex-shrink-0" />}
                    </button>
                  )
                })}
              </div>
              
              {filteredCities.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Sonuc bulunamadi</p>
                </div>
              )}
            </div>
            
            {/* Sticky Bottom Action Bar */}
            <div className="sticky bottom-0 px-5 py-4 bg-card border-t border-border/50 flex items-center gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-3 rounded-xl text-muted-foreground font-medium hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                Temizle
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="flex-1 py-3 rounded-xl font-bold text-background
                  bg-neon-purple shadow-lg shadow-neon-purple/30
                  hover:shadow-neon-purple/50 transition-all active:scale-[0.98]"
              >
                Uygula ({tempSelection.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
