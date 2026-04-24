"use client"

import React from "react"
import Link from "next/link"
import { ArrowLeft, Share2, Download, TrendingUp, TrendingDown, Minus, Sparkles, Target, Trophy, AlertCircle } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

interface MatchResult {
  id: string
  department: string
  university: string
  city: string
  matchPercentage: number
  trend: "up" | "down" | "stable"
  trendValue: number
  baseScore: number
  userScore: number
  difficulty: "safe" | "match" | "reach"
  tags: string[]
}

const mockResults: MatchResult[] = [
  {
    id: "1",
    department: "Yazilim Muhendisligi",
    university: "Istanbul Teknik Universitesi",
    city: "Istanbul",
    matchPercentage: 82,
    trend: "up",
    trendValue: 5,
    baseScore: 485,
    userScore: 498,
    difficulty: "safe",
    tags: ["Ingilizce", "Devlet"]
  },
  {
    id: "2",
    department: "Bilgisayar Muhendisligi",
    university: "Bogazici Universitesi",
    city: "Istanbul",
    matchPercentage: 74,
    trend: "stable",
    trendValue: 0,
    baseScore: 502,
    userScore: 498,
    difficulty: "match",
    tags: ["Ingilizce", "Devlet"]
  },
  {
    id: "3",
    department: "Elektrik-Elektronik Muh.",
    university: "ODTU",
    city: "Ankara",
    matchPercentage: 68,
    trend: "down",
    trendValue: 3,
    baseScore: 495,
    userScore: 498,
    difficulty: "match",
    tags: ["Ingilizce", "Devlet"]
  },
  {
    id: "4",
    department: "Yapay Zeka Muhendisligi",
    university: "Koc Universitesi",
    city: "Istanbul",
    matchPercentage: 45,
    trend: "up",
    trendValue: 8,
    baseScore: 520,
    userScore: 498,
    difficulty: "reach",
    tags: ["Ingilizce", "%50 Burs"]
  },
  {
    id: "5",
    department: "Bilgisayar Muhendisligi",
    university: "Hacettepe Universitesi",
    city: "Ankara",
    matchPercentage: 89,
    trend: "up",
    trendValue: 2,
    baseScore: 478,
    userScore: 498,
    difficulty: "safe",
    tags: ["Turkce", "Devlet"]
  },
  {
    id: "6",
    department: "Endustri Muhendisligi",
    university: "Sabanci Universitesi",
    city: "Istanbul",
    matchPercentage: 56,
    trend: "down",
    trendValue: 4,
    baseScore: 510,
    userScore: 498,
    difficulty: "reach",
    tags: ["Ingilizce", "%25 Burs"]
  }
]

const difficultyConfig = {
  safe: {
    label: "Guvenli",
    color: "text-neon-green",
    bg: "bg-neon-green/20",
    border: "border-neon-green/30",
    icon: Trophy
  },
  match: {
    label: "Esit Sans",
    color: "text-neon-blue",
    bg: "bg-neon-blue/20",
    border: "border-neon-blue/30",
    icon: Target
  },
  reach: {
    label: "Zorlayici",
    color: "text-neon-purple",
    bg: "bg-neon-purple/20",
    border: "border-neon-purple/30",
    icon: Sparkles
  }
}

function MatchCard({ result }: { result: MatchResult }) {
  const config = difficultyConfig[result.difficulty]
  const DifficultyIcon = config.icon
  
  const getProgressColor = (percentage: number) => {
    if (percentage >= 75) return "bg-neon-green"
    if (percentage >= 50) return "bg-neon-blue"
    if (percentage >= 25) return "bg-neon-purple"
    return "bg-neon-pink"
  }
  
  const getTrendIcon = () => {
    switch (result.trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-neon-green" />
      case "down":
        return <TrendingDown className="h-3 w-3 text-neon-pink" />
      default:
        return <Minus className="h-3 w-3 text-muted-foreground" />
    }
  }

  return (
    <Link
      href={`/department/${result.id}`}
      className="block bg-card rounded-3xl border border-border/50 p-4 transition-all active:scale-[0.98]"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-foreground font-bold text-base leading-tight">
            {result.department}
          </h3>
          <p className="text-muted-foreground text-sm mt-0.5">
            {result.university}
          </p>
          <p className="text-muted-foreground/70 text-xs">
            {result.city}
          </p>
        </div>
        
        {/* Match Percentage Circle */}
        <div className="relative flex items-center justify-center">
          <svg className="h-16 w-16 -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              className="text-secondary"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              strokeDasharray={`${result.matchPercentage * 1.76} 176`}
              strokeLinecap="round"
              className={getProgressColor(result.matchPercentage).replace("bg-", "text-")}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-lg font-bold ${getProgressColor(result.matchPercentage).replace("bg-", "text-")}`}>
              {result.matchPercentage}%
            </span>
          </div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-3">
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${getProgressColor(result.matchPercentage)}`}
            style={{ width: `${result.matchPercentage}%` }}
          />
        </div>
      </div>
      
      {/* Stats Row */}
      <div className="flex items-center gap-3 mb-3">
        {/* Difficulty Badge */}
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${config.bg} border ${config.border}`}>
          <DifficultyIcon className={`h-3.5 w-3.5 ${config.color}`} />
          <span className={`text-xs font-semibold ${config.color}`}>
            {config.label}
          </span>
        </div>
        
        {/* Trend */}
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary">
          {getTrendIcon()}
          <span className="text-xs text-muted-foreground">
            {result.trend === "stable" ? "Sabit" : `${result.trendValue}%`}
          </span>
        </div>
        
        {/* Score Comparison */}
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary ml-auto">
          <span className="text-xs text-muted-foreground">
            Taban: <span className="text-foreground font-medium">{result.baseScore}</span>
          </span>
        </div>
      </div>
      
      {/* Tags */}
      <div className="flex items-center gap-2">
        {result.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-secondary text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}

function StatsSummary() {
  const safeCount = mockResults.filter(r => r.difficulty === "safe").length
  const matchCount = mockResults.filter(r => r.difficulty === "match").length
  const reachCount = mockResults.filter(r => r.difficulty === "reach").length
  
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="bg-neon-green/10 border border-neon-green/20 rounded-2xl p-3 text-center">
        <Trophy className="h-5 w-5 text-neon-green mx-auto mb-1" />
        <p className="text-2xl font-bold text-neon-green">{safeCount}</p>
        <p className="text-xs text-muted-foreground">Guvenli</p>
      </div>
      <div className="bg-neon-blue/10 border border-neon-blue/20 rounded-2xl p-3 text-center">
        <Target className="h-5 w-5 text-neon-blue mx-auto mb-1" />
        <p className="text-2xl font-bold text-neon-blue">{matchCount}</p>
        <p className="text-xs text-muted-foreground">Esit Sans</p>
      </div>
      <div className="bg-neon-purple/10 border border-neon-purple/20 rounded-2xl p-3 text-center">
        <Sparkles className="h-5 w-5 text-neon-purple mx-auto mb-1" />
        <p className="text-2xl font-bold text-neon-purple">{reachCount}</p>
        <p className="text-xs text-muted-foreground">Zorlayici</p>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  const userScore = 498
  
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </Link>
          
          <h1 className="text-lg font-bold text-foreground">
            Sonuclar
          </h1>
          
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Share2 className="h-5 w-5 text-foreground" />
            </button>
            <button
              type="button"
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Download className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </header>
      
      <main className="px-4 py-6 space-y-6">
        {/* Title Section */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-1">
            Universite Sanslariniz
          </h2>
          <p className="text-muted-foreground text-sm">
            Puaniniza ve tercihlerinize gore
          </p>
          
          {/* User Score Display */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-blue/20 border border-neon-blue/30">
            <span className="text-sm text-muted-foreground">Puaniniz:</span>
            <span className="text-lg font-bold text-neon-blue">{userScore}</span>
          </div>
        </div>
        
        {/* Stats Summary */}
        <StatsSummary />
        
        {/* Info Banner */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-neon-purple/10 border border-neon-purple/20">
          <AlertCircle className="h-5 w-5 text-neon-purple shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-foreground font-medium">
              Nasil Hesaplandi?
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Eslesme oranlari, gecmis yil taban puanlari, kontenjan degisimleri ve tercih yogunlugu verilerine dayanarak hesaplanmistir.
            </p>
          </div>
        </div>
        
        {/* Results List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-foreground font-semibold">
              Eslesen Bolumler
            </h3>
            <span className="text-muted-foreground text-sm">
              {mockResults.length} sonuc
            </span>
          </div>
          
          {mockResults
            .sort((a, b) => b.matchPercentage - a.matchPercentage)
            .map((result) => (
              <MatchCard key={result.id} result={result} />
            ))}
        </div>
        
        {/* CTA */}
        <div className="pt-4">
          <Link
            href="/discover"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-neon-blue text-background font-bold text-lg transition-all active:scale-[0.98] shadow-lg shadow-neon-blue/30"
          >
            <Sparkles className="h-5 w-5" />
            Daha Fazla Kesfet
          </Link>
        </div>
      </main>
      
      <BottomNavigation />
    </div>
  )
}
