"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, ChevronDown, Trophy, TrendingUp, TrendingDown, Zap, Heart, Target, Sparkles, X } from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"

interface Department {
  id: string
  name: string
  university: string
  logo: string
  logoColor: string
  city: string
  baseScore: number
  ranking: number
  quota: number
  employmentRate: number
  graduationRate: number
  tuition: string
  language: string
  type: string
}

const sampleDepartments: Department[] = [
  {
    id: "1",
    name: "Yazilim Muhendisligi",
    university: "Istanbul Teknik Universitesi",
    logo: "ITU",
    logoColor: "from-blue-500 to-purple-600",
    city: "Istanbul",
    baseScore: 485.32,
    ranking: 1250,
    quota: 120,
    employmentRate: 94,
    graduationRate: 88,
    tuition: "Ucretsiz",
    language: "Ingilizce",
    type: "Devlet",
  },
  {
    id: "2",
    name: "Bilgisayar Muhendisligi",
    university: "Bogazici Universitesi",
    logo: "BU",
    logoColor: "from-green-400 to-blue-500",
    city: "Istanbul",
    baseScore: 492.15,
    ranking: 890,
    quota: 90,
    employmentRate: 96,
    graduationRate: 92,
    tuition: "Ucretsiz",
    language: "Ingilizce",
    type: "Devlet",
  },
  {
    id: "3",
    name: "Yazilim Muhendisligi",
    university: "ODTU",
    logo: "ODTU",
    logoColor: "from-purple-500 to-pink-500",
    city: "Ankara",
    baseScore: 478.50,
    ranking: 1580,
    quota: 100,
    employmentRate: 92,
    graduationRate: 85,
    tuition: "Ucretsiz",
    language: "Ingilizce",
    type: "Devlet",
  },
  {
    id: "4",
    name: "Elektrik Elektronik Muh.",
    university: "Koc Universitesi",
    logo: "KU",
    logoColor: "from-red-500 to-orange-500",
    city: "Istanbul",
    baseScore: 475.80,
    ranking: 1890,
    quota: 60,
    employmentRate: 91,
    graduationRate: 90,
    tuition: "Burslu %50",
    language: "Ingilizce",
    type: "Vakif",
  },
]

// VS Badge Component with pulse animation
function VSBadge() {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-full blur-xl opacity-60 animate-pulse" />
        <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.6)]">
          <span className="text-xl font-black text-white tracking-wider">VS</span>
        </div>
        <div className="absolute -inset-2 rounded-full border-2 border-neon-purple/30 animate-ping" />
      </div>
    </div>
  )
}

// Player Card Component
function PlayerCard({ 
  department, 
  side, 
  isWinner,
  onSelect,
  departments,
  otherSelected
}: { 
  department: Department | null
  side: "left" | "right"
  isWinner: boolean
  onSelect: (dept: Department) => void
  departments: Department[]
  otherSelected: Department | null
}) {
  const [isOpen, setIsOpen] = useState(false)
  const availableDepts = departments.filter((d) => d.id !== otherSelected?.id)
  
  if (!department) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full aspect-[3/4] rounded-3xl border-2 border-dashed border-border/50 bg-card/20 flex flex-col items-center justify-center gap-4 transition-all hover:border-neon-purple/50 hover:bg-card/30"
        >
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-muted-foreground/50 flex items-center justify-center">
            <span className="text-3xl text-muted-foreground/50">?</span>
          </div>
          <span className="text-sm text-muted-foreground">Bolum Sec</span>
        </button>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border/50 rounded-2xl overflow-hidden z-50 shadow-xl max-h-64 overflow-y-auto">
            {availableDepts.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => {
                  onSelect(dept)
                  setIsOpen(false)
                }}
                className="w-full p-3 flex items-center gap-3 hover:bg-secondary/50 transition-colors border-b border-border/30 last:border-b-0"
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${dept.logoColor} flex items-center justify-center shrink-0`}>
                  <span className="text-[10px] font-bold text-white">{dept.logo}</span>
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{dept.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{dept.university}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }
  
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full aspect-[3/4] rounded-3xl border-2 p-4 flex flex-col items-center justify-center gap-3
          transition-all duration-500 relative overflow-hidden
          ${isWinner 
            ? "border-neon-green/50 bg-gradient-to-b from-neon-green/10 to-transparent shadow-[0_0_40px_rgba(132,204,22,0.2)]" 
            : "border-border/50 bg-card/30"
          }
        `}
      >
        {/* Winner glow effect */}
        {isWinner && (
          <div className="absolute inset-0 bg-gradient-to-t from-neon-green/20 via-transparent to-transparent" />
        )}
        
        {/* Logo with neon glow */}
        <div className={`
          relative w-20 h-20 rounded-full bg-gradient-to-br ${department.logoColor} 
          flex items-center justify-center shadow-lg
          ${isWinner ? "shadow-[0_0_30px_rgba(132,204,22,0.4)]" : "shadow-[0_0_20px_rgba(139,92,246,0.3)]"}
        `}>
          <span className="text-lg font-black text-white">{department.logo}</span>
          <div className={`absolute -inset-1 rounded-full border-2 ${isWinner ? "border-neon-green/50" : "border-white/20"}`} />
        </div>
        
        {/* Department info */}
        <div className="text-center relative z-10">
          <h3 className="font-bold text-foreground text-sm leading-tight mb-1">{department.name}</h3>
          <p className="text-xs text-muted-foreground mb-2">{department.university}</p>
          <p className="text-xs text-muted-foreground">{department.city}</p>
        </div>
        
        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-1.5 relative z-10">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30">
            {department.language}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-500/20 text-purple-400 border border-purple-500/30">
            {department.type}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
            department.tuition === "Ucretsiz" 
              ? "bg-green-500/20 text-green-400 border border-green-500/30" 
              : "bg-orange-500/20 text-orange-400 border border-orange-500/30"
          }`}>
            {department.tuition}
          </span>
        </div>
        
        {/* Change button indicator */}
        <ChevronDown className="absolute bottom-3 right-3 w-4 h-4 text-muted-foreground" />
      </button>
      
      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border/50 rounded-2xl overflow-hidden z-50 shadow-xl max-h-64 overflow-y-auto">
          {availableDepts.map((dept) => (
            <button
              key={dept.id}
              type="button"
              onClick={() => {
                onSelect(dept)
                setIsOpen(false)
              }}
              className="w-full p-3 flex items-center gap-3 hover:bg-secondary/50 transition-colors border-b border-border/30 last:border-b-0"
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${dept.logoColor} flex items-center justify-center shrink-0`}>
                <span className="text-[10px] font-bold text-white">{dept.logo}</span>
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{dept.name}</p>
                <p className="text-xs text-muted-foreground truncate">{dept.university}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Comparison Metric Card
function CompareMetricCard({ 
  label, 
  valueA, 
  valueB, 
  higherIsBetter = true,
  type = "numeric"
}: { 
  label: string
  valueA: string | number
  valueB: string | number
  higherIsBetter?: boolean
  type?: "numeric" | "language" | "city" | "tuition"
}) {
  const [animateA, setAnimateA] = useState(false)
  const [animateB, setAnimateB] = useState(false)
  
  let winnerA = false
  let winnerB = false
  let isDraw = false
  
  if (type === "numeric" && typeof valueA === "number" && typeof valueB === "number") {
    if (valueA === valueB) {
      isDraw = true
    } else if (higherIsBetter) {
      winnerA = valueA > valueB
      winnerB = valueB > valueA
    } else {
      winnerA = valueA < valueB
      winnerB = valueB < valueA
    }
  }
  
  useEffect(() => {
    if (winnerA) {
      const timer = setTimeout(() => setAnimateA(true), 300)
      return () => clearTimeout(timer)
    }
  }, [winnerA])
  
  useEffect(() => {
    if (winnerB) {
      const timer = setTimeout(() => setAnimateB(true), 300)
      return () => clearTimeout(timer)
    }
  }, [winnerB])
  
  const getChipStyle = (value: string | number, isWinner: boolean) => {
    if (type === "language") {
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    }
    if (type === "city") {
      return "bg-purple-500/20 text-purple-400 border-purple-500/30"
    }
    if (type === "tuition") {
      return value === "Ucretsiz" 
        ? "bg-green-500/20 text-green-400 border-green-500/30"
        : "bg-orange-500/20 text-orange-400 border-orange-500/30"
    }
    if (isWinner) {
      return "bg-neon-green/20 text-neon-green border-neon-green/50 shadow-[0_0_15px_rgba(132,204,22,0.3)]"
    }
    if (isDraw) {
      return "bg-purple-500/20 text-purple-400 border-purple-500/30"
    }
    return "bg-muted/50 text-muted-foreground border-border/50"
  }
  
  return (
    <div className="p-4 rounded-2xl bg-card/30 border border-border/30">
      {/* Label */}
      <p className="text-center text-xs font-medium text-muted-foreground mb-3">{label}</p>
      
      {/* Values */}
      <div className="flex items-center justify-between gap-4">
        {/* Left value */}
        <div className="flex-1 flex justify-center">
          <div className={`
            relative px-4 py-2 rounded-full border text-sm font-bold transition-all duration-500
            ${getChipStyle(valueA, winnerA)}
          `}>
            {typeof valueA === "number" ? valueA.toLocaleString("tr-TR") : valueA}
            {winnerA && type === "numeric" && (
              <>
                <TrendingUp className="inline-block ml-1.5 w-4 h-4 animate-bounce" />
                {animateA && (
                  <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-neon-green animate-ping" />
                )}
              </>
            )}
            {!winnerA && !isDraw && type === "numeric" && (
              <TrendingDown className="inline-block ml-1.5 w-4 h-4 opacity-50" />
            )}
          </div>
        </div>
        
        {/* VS indicator */}
        <div className="w-8 h-8 rounded-full bg-muted/30 flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-muted-foreground" />
        </div>
        
        {/* Right value */}
        <div className="flex-1 flex justify-center">
          <div className={`
            relative px-4 py-2 rounded-full border text-sm font-bold transition-all duration-500
            ${getChipStyle(valueB, winnerB)}
          `}>
            {typeof valueB === "number" ? valueB.toLocaleString("tr-TR") : valueB}
            {winnerB && type === "numeric" && (
              <>
                <TrendingUp className="inline-block ml-1.5 w-4 h-4 animate-bounce" />
                {animateB && (
                  <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-neon-green animate-ping" />
                )}
              </>
            )}
            {!winnerB && !isDraw && type === "numeric" && (
              <TrendingDown className="inline-block ml-1.5 w-4 h-4 opacity-50" />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Decision Helper Card
function DecisionHelper({ departmentA, departmentB, winsA, winsB }: { 
  departmentA: Department
  departmentB: Department
  winsA: number
  winsB: number
}) {
  const winner = winsA > winsB ? departmentA : departmentB
  const loser = winsA > winsB ? departmentB : departmentA
  const winnerWins = winsA > winsB ? winsA : winsB
  
  const advantages = []
  
  if (winner.baseScore > loser.baseScore) advantages.push("daha yuksek taban puan")
  if (winner.ranking < loser.ranking) advantages.push("daha iyi siralama")
  if (winner.employmentRate > loser.employmentRate) advantages.push("daha yuksek istihdam orani")
  if (winner.quota > loser.quota) advantages.push("daha genis kontenjan")
  
  return (
    <div className="p-5 rounded-3xl bg-gradient-to-br from-neon-purple/10 to-neon-blue/5 border border-neon-purple/30">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 rounded-xl bg-neon-purple/20">
          <Sparkles className="w-5 h-5 text-neon-purple" />
        </div>
        <h3 className="font-bold text-foreground">Hizli Yorum</h3>
      </div>
      
      <div className="space-y-2 text-sm">
        <p className="text-foreground">
          <span className="font-bold text-neon-green">{winner.university}</span> {advantages.slice(0, 2).join(" ve ")} ile one cikiyor.
        </p>
        {winsA !== winsB && (
          <p className="text-muted-foreground">
            {loser.university} ise {loser.quota > winner.quota ? "daha genis kontenjan" : loser.tuition !== winner.tuition ? "farkli ucret secenekleri" : "farkli avantajlar"} sunuyor.
          </p>
        )}
        {winsA === winsB && (
          <p className="text-neon-purple font-medium">
            Iki secim de birbirine cok yakin! Tercihini sehir ve kariyer hedeflerine gore yapabilirsin.
          </p>
        )}
      </div>
    </div>
  )
}

export default function ComparePage() {
  const [departmentA, setDepartmentA] = useState<Department | null>(sampleDepartments[0])
  const [departmentB, setDepartmentB] = useState<Department | null>(sampleDepartments[1])

  const winsA = departmentA && departmentB ? [
    departmentA.baseScore > departmentB.baseScore,
    departmentA.ranking < departmentB.ranking,
    departmentA.quota > departmentB.quota,
    departmentA.employmentRate > departmentB.employmentRate,
    departmentA.graduationRate > departmentB.graduationRate,
  ].filter(Boolean).length : 0

  const winsB = departmentA && departmentB ? [
    departmentB.baseScore > departmentA.baseScore,
    departmentB.ranking < departmentA.ranking,
    departmentB.quota > departmentA.quota,
    departmentB.employmentRate > departmentA.employmentRate,
    departmentB.graduationRate > departmentA.graduationRate,
  ].filter(Boolean).length : 0

  const hasSelection = departmentA && departmentB

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/explore" className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center">
              <ArrowLeft className="h-5 w-5 text-foreground" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-foreground">Karsilastir</h1>
              <p className="text-xs text-muted-foreground">Hangisi sana daha uygun?</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Hero Battle Cards */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <PlayerCard
              department={departmentA}
              side="left"
              isWinner={hasSelection ? winsA > winsB : false}
              onSelect={setDepartmentA}
              departments={sampleDepartments}
              otherSelected={departmentB}
            />
            <PlayerCard
              department={departmentB}
              side="right"
              isWinner={hasSelection ? winsB > winsA : false}
              onSelect={setDepartmentB}
              departments={sampleDepartments}
              otherSelected={departmentA}
            />
          </div>
          
          {/* VS Badge between cards */}
          {hasSelection && <VSBadge />}
        </div>

        {/* Score Summary Bar */}
        {hasSelection && (
          <div className="flex items-center justify-center gap-6 py-3">
            <div className={`
              flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-500
              ${winsA > winsB 
                ? "bg-neon-green/20 text-neon-green shadow-[0_0_20px_rgba(132,204,22,0.3)] scale-110" 
                : winsA === winsB
                  ? "bg-purple-500/20 text-purple-400"
                  : "bg-muted/30 text-muted-foreground"
              }
            `}>
              {winsA > winsB && <Trophy className="h-5 w-5 animate-bounce" />}
              <span className="text-sm font-bold">Avantaj: {winsA}</span>
            </div>
            
            <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
            
            <div className={`
              flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-500
              ${winsB > winsA 
                ? "bg-neon-green/20 text-neon-green shadow-[0_0_20px_rgba(132,204,22,0.3)] scale-110" 
                : winsA === winsB
                  ? "bg-purple-500/20 text-purple-400"
                  : "bg-muted/30 text-muted-foreground"
              }
            `}>
              {winsB > winsA && <Trophy className="h-5 w-5 animate-bounce" />}
              <span className="text-sm font-bold">Avantaj: {winsB}</span>
            </div>
          </div>
        )}

        {/* Comparison Metrics */}
        {hasSelection && (
          <div className="space-y-3">
            <CompareMetricCard
              label="Taban Puan"
              valueA={departmentA.baseScore}
              valueB={departmentB.baseScore}
              higherIsBetter={true}
            />
            <CompareMetricCard
              label="Siralama"
              valueA={departmentA.ranking}
              valueB={departmentB.ranking}
              higherIsBetter={false}
            />
            <CompareMetricCard
              label="Kontenjan"
              valueA={departmentA.quota}
              valueB={departmentB.quota}
              higherIsBetter={true}
            />
            <CompareMetricCard
              label="Istihdam Orani %"
              valueA={departmentA.employmentRate}
              valueB={departmentB.employmentRate}
              higherIsBetter={true}
            />
            <CompareMetricCard
              label="Mezuniyet Orani %"
              valueA={departmentA.graduationRate}
              valueB={departmentB.graduationRate}
              higherIsBetter={true}
            />
            <CompareMetricCard
              label="Egitim Dili"
              valueA={departmentA.language}
              valueB={departmentB.language}
              type="language"
            />
            <CompareMetricCard
              label="Sehir"
              valueA={departmentA.city}
              valueB={departmentB.city}
              type="city"
            />
            <CompareMetricCard
              label="Ucret Durumu"
              valueA={departmentA.tuition}
              valueB={departmentB.tuition}
              type="tuition"
            />
          </div>
        )}

        {/* Decision Helper */}
        {hasSelection && (
          <DecisionHelper 
            departmentA={departmentA} 
            departmentB={departmentB}
            winsA={winsA}
            winsB={winsB}
          />
        )}

        {/* Action Buttons */}
        {hasSelection && (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-4 rounded-2xl border border-neon-pink/50 bg-neon-pink/10 text-neon-pink font-bold transition-all active:scale-[0.98] hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]"
            >
              <Heart className="w-5 h-5" />
              Favorilere Ekle
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-4 rounded-2xl border border-neon-blue/50 bg-neon-blue/10 text-neon-blue font-bold transition-all active:scale-[0.98] hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            >
              <Target className="w-5 h-5" />
              Hedef Belirle
            </button>
          </div>
        )}

        {/* Empty State */}
        {!hasSelection && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full blur-2xl opacity-30" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                <Zap className="h-10 w-10 text-muted-foreground/50" />
              </div>
            </div>
            <p className="text-lg font-bold text-foreground mb-2">Karsilastirmaya Basla</p>
            <p className="text-sm text-muted-foreground max-w-xs mb-6">
              Karsilastirmak icin iki bolum sec ve hangisinin sana daha uygun oldugunu gor
            </p>
            <Link
              href="/explore"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]"
            >
              Bolum Sec
            </Link>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}
