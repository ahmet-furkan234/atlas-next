"use client"

import React, { useState } from "react"
import { X, Search, Heart, ChevronLeft, Sparkles, RotateCcw } from "lucide-react"
import Link from "next/link"
import { SwipeCard } from "@/components/swipe-card"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import Loading from "./loading"

interface Department {
  id: string
  name: string
  university: string
  city: string
  ranking: number
  baseScore: number
  tags: string[]
  color: string
}

const initialDepartments: Department[] = [
  {
    id: "1",
    name: "Yazilim Muhendisligi",
    university: "Istanbul Teknik Universitesi",
    city: "Istanbul",
    ranking: 1250,
    baseScore: 485.32,
    tags: ["Ingilizce", "%50 Burslu", "Devlet"],
    color: "blue",
  },
  {
    id: "2",
    name: "Bilgisayar Muhendisligi",
    university: "Bogazici Universitesi",
    city: "Istanbul",
    ranking: 890,
    baseScore: 498.45,
    tags: ["Ingilizce", "Devlet", "Kampus"],
    color: "purple",
  },
  {
    id: "3",
    name: "Elektrik-Elektronik Muhendisligi",
    university: "ODTU",
    city: "Ankara",
    ranking: 1580,
    baseScore: 478.90,
    tags: ["Ingilizce", "Devlet", "Staj Imkani"],
    color: "green",
  },
  {
    id: "4",
    name: "Yapay Zeka Muhendisligi",
    university: "Koc Universitesi",
    city: "Istanbul",
    ranking: 2100,
    baseScore: 465.20,
    tags: ["Ingilizce", "%100 Burslu", "Ozel"],
    color: "pink",
  },
  {
    id: "5",
    name: "Veri Bilimi",
    university: "Sabanci Universitesi",
    city: "Istanbul",
    ranking: 2450,
    baseScore: 458.75,
    tags: ["Ingilizce", "%75 Burslu", "Ozel"],
    color: "blue",
  },
  {
    id: "6",
    name: "Mekatronik Muhendisligi",
    university: "Yildiz Teknik Universitesi",
    city: "Istanbul",
    ranking: 3200,
    baseScore: 445.60,
    tags: ["Turkce", "Devlet", "Gece Ogretimi"],
    color: "purple",
  },
]

export default function DiscoverPage() {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments)
  const [favorites, setFavorites] = useState<Department[]>([])
  const [rejected, setRejected] = useState<Department[]>([])
  const [lastAction, setLastAction] = useState<{ type: "favorite" | "reject"; department: Department } | null>(null)
  const searchParams = useSearchParams()

  const handleSwipe = (direction: "left" | "right") => {
    if (departments.length === 0) return
    
    const current = departments[0]
    const remaining = departments.slice(1)
    
    if (direction === "right") {
      setFavorites((prev) => [...prev, current])
      setLastAction({ type: "favorite", department: current })
    } else {
      setRejected((prev) => [...prev, current])
      setLastAction({ type: "reject", department: current })
    }
    
    setDepartments(remaining)
  }

  const handleUndo = () => {
    if (!lastAction) return
    
    if (lastAction.type === "favorite") {
      setFavorites((prev) => prev.filter((d) => d.id !== lastAction.department.id))
    } else {
      setRejected((prev) => prev.filter((d) => d.id !== lastAction.department.id))
    }
    
    setDepartments((prev) => [lastAction.department, ...prev])
    setLastAction(null)
  }

  const handleDetails = () => {
    if (departments.length === 0) return
    // Navigate to department details
  }

  const handleReject = () => {
    if (departments.length === 0) return
    const current = departments[0]
    const remaining = departments.slice(1)
    setRejected((prev) => [...prev, current])
    setLastAction({ type: "reject", department: current })
    setDepartments(remaining)
  }

  const handleFavorite = () => {
    if (departments.length === 0) return
    const current = departments[0]
    const remaining = departments.slice(1)
    setFavorites((prev) => [...prev, current])
    setLastAction({ type: "favorite", department: current })
    setDepartments(remaining)
  }

  const resetCards = () => {
    setDepartments(initialDepartments)
    setFavorites([])
    setRejected([])
    setLastAction(null)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="p-2 rounded-full hover:bg-secondary transition-colors">
            <ChevronLeft className="h-6 w-6 text-foreground" />
          </Link>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-neon-purple" />
            <h1 className="text-lg font-bold text-foreground">Kesfet</h1>
          </div>
          <div className="flex items-center gap-2">
            {lastAction && (
              <button
                type="button"
                onClick={handleUndo}
                className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <RotateCcw className="h-5 w-5 text-foreground" />
              </button>
            )}
            <div className="px-3 py-1 rounded-full bg-neon-pink/20 border border-neon-pink/30">
              <span className="text-neon-pink text-sm font-medium">{favorites.length}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Card Stack Area */}
      <div className="flex-1 relative px-4 pt-6 pb-40">
        {departments.length > 0 ? (
          <div className="relative h-[420px]">
            {departments.slice(0, 3).map((dept, index) => (
              <SwipeCard
                key={dept.id}
                department={dept}
                isTop={index === 0}
                onSwipe={handleSwipe}
                onDetails={handleDetails}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[420px] text-center px-6">
            <div className="w-20 h-20 rounded-full bg-neon-purple/20 flex items-center justify-center mb-4">
              <Sparkles className="h-10 w-10 text-neon-purple" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Tum Bolumler Gezildi!</h2>
            <p className="text-muted-foreground text-sm mb-6">
              {favorites.length} bolumu favorilere ekledin
            </p>
            <button
              type="button"
              onClick={resetCards}
              className="px-6 py-3 rounded-full bg-neon-purple text-background font-semibold transition-all hover:shadow-lg hover:shadow-neon-purple/30"
            >
              Tekrar Kesfet
            </button>
          </div>
        )}

        {/* Stats Bar */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <span className="text-muted-foreground text-sm">{rejected.length} Gecildi</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-green" />
            <span className="text-muted-foreground text-sm">{favorites.length} Favorilendi</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background to-transparent pt-12 pb-8">
        <div className="flex items-center justify-center gap-6">
          {/* Reject Button */}
          <button
            type="button"
            onClick={handleReject}
            disabled={departments.length === 0}
            className="w-16 h-16 rounded-full bg-card border-2 border-destructive/50 flex items-center justify-center transition-all hover:scale-110 hover:border-destructive hover:shadow-lg hover:shadow-destructive/30 disabled:opacity-50 disabled:hover:scale-100"
          >
            <X className="h-8 w-8 text-destructive" />
          </button>

          {/* Details Button */}
          <Link
            href={departments.length > 0 ? `/department/${departments[0].id}` : "#"}
            className={`w-14 h-14 rounded-full bg-card border-2 border-neon-blue/50 flex items-center justify-center transition-all hover:scale-110 hover:border-neon-blue hover:shadow-lg hover:shadow-neon-blue/30 ${departments.length === 0 ? "opacity-50 pointer-events-none" : ""}`}
          >
            <Search className="h-6 w-6 text-neon-blue" />
          </Link>

          {/* Favorite Button */}
          <button
            type="button"
            onClick={handleFavorite}
            disabled={departments.length === 0}
            className="w-16 h-16 rounded-full bg-card border-2 border-neon-green/50 flex items-center justify-center transition-all hover:scale-110 hover:border-neon-green hover:shadow-lg hover:shadow-neon-green/30 disabled:opacity-50 disabled:hover:scale-100"
          >
            <Heart className="h-8 w-8 text-neon-green" />
          </button>
        </div>

        {/* Swipe Hint */}
        {departments.length > 0 && (
          <p className="text-center text-muted-foreground text-xs mt-4">
            Kaydirarak veya butonlara tiklayarak sec
          </p>
        )}
      </div>
    </div>
  )
}

export const Loading = () => null
