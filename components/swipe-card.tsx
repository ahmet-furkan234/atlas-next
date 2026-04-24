"use client"

import React, { useState, useRef } from "react"
import { MapPin, GraduationCap, TrendingUp, Star } from "lucide-react"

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

interface SwipeCardProps {
  department: Department
  isTop: boolean
  onSwipe: (direction: "left" | "right") => void
  onDetails: () => void
}

export function SwipeCard({ department, isTop, onSwipe, onDetails }: SwipeCardProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  const handleStart = (clientX: number, clientY: number) => {
    if (!isTop) return
    setIsDragging(true)
    setStartPos({ x: clientX, y: clientY })
  }

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging || !isTop) return
    const deltaX = clientX - startPos.x
    const deltaY = clientY - startPos.y
    setPosition({ x: deltaX, y: deltaY * 0.3 })
  }

  const handleEnd = () => {
    if (!isDragging || !isTop) return
    setIsDragging(false)
    
    const threshold = 100
    if (position.x > threshold) {
      onSwipe("right")
    } else if (position.x < -threshold) {
      onSwipe("left")
    } else {
      setPosition({ x: 0, y: 0 })
    }
  }

  const rotation = position.x * 0.1
  const opacity = Math.max(0, 1 - Math.abs(position.x) / 300)

  const getOverlayOpacity = () => {
    if (position.x > 50) return Math.min((position.x - 50) / 100, 1)
    if (position.x < -50) return Math.min((-position.x - 50) / 100, 1)
    return 0
  }

  const colorClasses: Record<string, string> = {
    blue: "from-neon-blue/30 to-neon-blue/5",
    green: "from-neon-green/30 to-neon-green/5",
    purple: "from-neon-purple/30 to-neon-purple/5",
    pink: "from-neon-pink/30 to-neon-pink/5",
  }

  return (
    <div
      ref={cardRef}
      className={`absolute inset-x-4 top-0 h-[420px] ${isTop ? "cursor-grab active:cursor-grabbing z-10" : "z-0"}`}
      style={{
        transform: isTop 
          ? `translateX(${position.x}px) translateY(${position.y}px) rotate(${rotation}deg) scale(1)`
          : `translateY(${8}px) scale(0.95)`,
        opacity: isTop ? opacity : 0.7,
        transition: isDragging ? "none" : "all 0.3s ease-out",
      }}
      onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleEnd}
    >
      <div className={`
        relative h-full w-full rounded-3xl border border-border/50 
        bg-gradient-to-b ${colorClasses[department.color] || colorClasses.blue}
        backdrop-blur-sm overflow-hidden
      `}>
        {/* Swipe Indicators */}
        {isTop && (
          <>
            <div 
              className="absolute top-6 left-6 px-4 py-2 rounded-full border-2 border-neon-green bg-neon-green/20 z-20"
              style={{ opacity: position.x > 50 ? getOverlayOpacity() : 0 }}
            >
              <span className="text-neon-green font-bold text-lg">EKLE</span>
            </div>
            <div 
              className="absolute top-6 right-6 px-4 py-2 rounded-full border-2 border-destructive bg-destructive/20 z-20"
              style={{ opacity: position.x < -50 ? getOverlayOpacity() : 0 }}
            >
              <span className="text-destructive font-bold text-lg">GEC</span>
            </div>
          </>
        )}

        {/* Card Content */}
        <div className="flex flex-col h-full p-6">
          {/* University Logo */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-card/80 border border-border/50 flex items-center justify-center">
              <span className="text-xl font-bold text-foreground">
                {department.university.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-muted-foreground text-sm">{department.university}</p>
              <div className="flex items-center gap-1 text-muted-foreground text-xs mt-1">
                <MapPin className="h-3 w-3" />
                <span>{department.city}</span>
              </div>
            </div>
          </div>

          {/* Department Name */}
          <h2 className="text-2xl font-bold text-foreground leading-tight mb-4 text-balance">
            {department.name}
          </h2>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {department.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-card/60 border border-border/50 text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-auto grid grid-cols-2 gap-3">
            <div className="bg-card/60 rounded-2xl p-4 border border-border/30">
              <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>Taban Puan</span>
              </div>
              <p className="text-2xl font-bold text-neon-blue">{department.baseScore.toFixed(2)}</p>
            </div>
            <div className="bg-card/60 rounded-2xl p-4 border border-border/30">
              <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Siralama</span>
              </div>
              <p className="text-2xl font-bold text-neon-purple">#{department.ranking.toLocaleString()}</p>
            </div>
          </div>

          {/* Rating Stars */}
          <div className="flex items-center justify-center gap-1 mt-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${star <= 4 ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`}
              />
            ))}
            <span className="text-muted-foreground text-xs ml-2">4.2 / 5</span>
          </div>
        </div>
      </div>
    </div>
  )
}
