"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  Building2, 
  Globe, 
  GraduationCap,
  Cpu,
  Stethoscope,
  Scale,
  BookOpen,
  Palette,
  TrendingUp,
  Rocket,
  Bot,
  Zap
} from "lucide-react"

// Step indicator
function StepIndicator({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-2 rounded-full transition-all duration-300 ${
            index === currentStep
              ? "w-8 bg-neon-blue shadow-[0_0_10px_rgba(99,179,237,0.5)]"
              : index < currentStep
                ? "w-2 bg-neon-green"
                : "w-2 bg-muted"
          }`}
        />
      ))}
    </div>
  )
}

// Quick chip button
function QuickChip({ 
  label, 
  selected, 
  onClick,
  color = "blue"
}: { 
  label: string
  selected: boolean
  onClick: () => void
  color?: "blue" | "green" | "purple" | "pink"
}) {
  const colors = {
    blue: selected 
      ? "bg-neon-blue/20 border-neon-blue text-neon-blue shadow-[0_0_15px_rgba(99,179,237,0.3)]" 
      : "bg-card border-border text-muted-foreground hover:border-neon-blue/50",
    green: selected 
      ? "bg-neon-green/20 border-neon-green text-neon-green shadow-[0_0_15px_rgba(132,204,22,0.3)]" 
      : "bg-card border-border text-muted-foreground hover:border-neon-green/50",
    purple: selected 
      ? "bg-neon-purple/20 border-neon-purple text-neon-purple shadow-[0_0_15px_rgba(168,85,247,0.3)]" 
      : "bg-card border-border text-muted-foreground hover:border-neon-purple/50",
    pink: selected 
      ? "bg-neon-pink/20 border-neon-pink text-neon-pink shadow-[0_0_15px_rgba(236,72,153,0.3)]" 
      : "bg-card border-border text-muted-foreground hover:border-neon-pink/50",
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${colors[color]}`}
    >
      {label}
    </button>
  )
}

// Priority slider
function PrioritySlider({ 
  label, 
  value, 
  onChange,
  color
}: { 
  label: string
  value: number
  onChange: (value: number) => void
  color: string
}) {
  const colorClasses: Record<string, string> = {
    blue: "from-neon-blue to-neon-blue",
    green: "from-neon-green to-neon-green",
    purple: "from-neon-purple to-neon-purple",
    pink: "from-neon-pink to-neon-pink",
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-foreground font-medium">{label}</span>
        <span className="text-muted-foreground text-sm">{value}%</span>
      </div>
      <div className="relative">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full transition-all duration-300`}
            style={{ width: `${value}%` }}
          />
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div 
          className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-foreground border-2 border-background shadow-lg transition-all duration-300`}
          style={{ left: `calc(${value}% - 10px)` }}
        />
      </div>
    </div>
  )
}

// Interest category card
function InterestCard({ 
  icon: Icon, 
  label, 
  selected, 
  onClick,
  color
}: { 
  icon: React.ElementType
  label: string
  selected: boolean
  onClick: () => void
  color: string
}) {
  const colorClasses: Record<string, { bg: string; icon: string; border: string; glow: string }> = {
    blue: { bg: "bg-neon-blue/10", icon: "text-neon-blue", border: "border-neon-blue", glow: "shadow-[0_0_20px_rgba(99,179,237,0.4)]" },
    green: { bg: "bg-neon-green/10", icon: "text-neon-green", border: "border-neon-green", glow: "shadow-[0_0_20px_rgba(132,204,22,0.4)]" },
    purple: { bg: "bg-neon-purple/10", icon: "text-neon-purple", border: "border-neon-purple", glow: "shadow-[0_0_20px_rgba(168,85,247,0.4)]" },
    pink: { bg: "bg-neon-pink/10", icon: "text-neon-pink", border: "border-neon-pink", glow: "shadow-[0_0_20px_rgba(236,72,153,0.4)]" },
    cyan: { bg: "bg-cyan-500/10", icon: "text-cyan-400", border: "border-cyan-400", glow: "shadow-[0_0_20px_rgba(34,211,238,0.4)]" },
    amber: { bg: "bg-amber-500/10", icon: "text-amber-400", border: "border-amber-400", glow: "shadow-[0_0_20px_rgba(251,191,36,0.4)]" },
  }

  const colors = colorClasses[color]

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-4 min-w-[100px] rounded-2xl border-2 transition-all duration-300 ${
        selected 
          ? `${colors.bg} ${colors.border} ${colors.glow}` 
          : "bg-card border-border hover:border-muted-foreground"
      }`}
    >
      <div className={`p-3 rounded-xl ${colors.bg} mb-2`}>
        <Icon className={`h-6 w-6 ${selected ? colors.icon : "text-muted-foreground"}`} />
      </div>
      <span className={`text-sm font-medium ${selected ? "text-foreground" : "text-muted-foreground"}`}>
        {label}
      </span>
    </button>
  )
}

// Robot illustration
function RobotIllustration() {
  return (
    <div className="relative w-32 h-32 mx-auto mb-4">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/30 via-neon-purple/30 to-neon-pink/30 rounded-full blur-2xl animate-pulse" />
      
      {/* Robot body */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative">
          {/* Head */}
          <div className="w-20 h-20 bg-gradient-to-br from-card to-muted rounded-2xl border-2 border-neon-blue/50 flex items-center justify-center shadow-[0_0_30px_rgba(99,179,237,0.3)]">
            {/* Eyes */}
            <div className="flex gap-3">
              <div className="w-4 h-4 bg-neon-blue rounded-full animate-pulse shadow-[0_0_10px_rgba(99,179,237,0.8)]" />
              <div className="w-4 h-4 bg-neon-purple rounded-full animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
            </div>
          </div>
          
          {/* Antenna */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-3 h-3 bg-neon-green rounded-full animate-bounce shadow-[0_0_10px_rgba(132,204,22,0.8)]" />
            <div className="w-0.5 h-3 bg-muted-foreground" />
          </div>
          
          {/* Sparkles */}
          <Sparkles className="absolute -top-2 -right-4 h-5 w-5 text-neon-pink animate-pulse" />
          <Zap className="absolute -bottom-1 -left-4 h-4 w-4 text-neon-green animate-pulse" />
        </div>
      </div>
    </div>
  )
}

const interestCategories = [
  { id: "tech", icon: Cpu, label: "Teknoloji", color: "blue" },
  { id: "engineering", icon: TrendingUp, label: "Muhendislik", color: "green" },
  { id: "health", icon: Stethoscope, label: "Saglik", color: "pink" },
  { id: "law", icon: Scale, label: "Hukuk", color: "purple" },
  { id: "education", icon: BookOpen, label: "Egitim", color: "cyan" },
  { id: "art", icon: Palette, label: "Sanat", color: "amber" },
]

export default function PreferenceRobotPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  // Step 1 - Score
  const [ranking, setRanking] = useState("")
  const [scoreType, setScoreType] = useState("SAY")
  
  // Step 2 - Preferences
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [selectedUniTypes, setSelectedUniTypes] = useState<string[]>([])
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [selectedScholarships, setSelectedScholarships] = useState<string[]>([])
  
  // Step 3 - Interests
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  
  // Step 4 - Priorities
  const [priorities, setPriorities] = useState({
    city: 50,
    prestige: 70,
    scholarship: 60,
    passion: 80,
  })

  const toggleSelection = (
    item: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selected.includes(item)) {
      setSelected(selected.filter(i => i !== item))
    } else {
      setSelected([...selected, item])
    }
  }

  const handleQuickRanking = (value: string) => {
    setRanking(value.replace("K", "000"))
  }

  const handleFindMatches = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      window.location.href = "/results"
    }, 2000)
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return ranking.length > 0
      case 1:
        return selectedCities.length > 0 || selectedUniTypes.length > 0
      case 2:
        return selectedInterests.length > 0
      case 3:
        return true
      default:
        return false
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="bg-card rounded-3xl border border-neon-blue/30 p-6 shadow-[0_0_30px_rgba(99,179,237,0.1)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-neon-blue/10">
                  <GraduationCap className="h-5 w-5 text-neon-blue" />
                </div>
                <h3 className="text-foreground font-bold">Sıralaman kaç?</h3>
              </div>
              
              <div className="relative mb-4">
                <input
                  type="number"
                  value={ranking}
                  onChange={(e) => setRanking(e.target.value)}
                  placeholder="Örn: 150000"
                  className="w-full bg-background border border-border rounded-full px-5 py-4 text-foreground text-lg font-bold text-center focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all"
                />
              </div>
              
              <p className="text-muted-foreground text-sm text-center mb-4">Hızlı Seçim</p>
              <div className="flex flex-wrap justify-center gap-2">
                {["50K", "100K", "150K", "200K", "300K", "500K"].map((value) => (
                  <QuickChip
                    key={value}
                    label={value}
                    selected={ranking === value.replace("K", "000")}
                    onClick={() => handleQuickRanking(value)}
                    color="blue"
                  />
                ))}
              </div>
            </div>

            <div className="bg-card rounded-3xl border border-neon-green/30 p-6 shadow-[0_0_30px_rgba(132,204,22,0.1)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-neon-green/10">
                  <TrendingUp className="h-5 w-5 text-neon-green" />
                </div>
                <h3 className="text-foreground font-bold">Puan Türün</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {["SAY", "EA", "SOZ", "DIL"].map((type) => (
                  <QuickChip
                    key={type}
                    label={type}
                    selected={scoreType === type}
                    onClick={() => setScoreType(type)}
                    color="green"
                  />
                ))}
              </div>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-5">
            {/* Cities */}
            <div className="bg-card rounded-3xl border border-neon-blue/30 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-neon-blue/10">
                  <MapPin className="h-5 w-5 text-neon-blue" />
                </div>
                <h3 className="text-foreground font-bold">Tercih Ettigin Sehirler</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Diger"].map((city) => (
                  <QuickChip
                    key={city}
                    label={city}
                    selected={selectedCities.includes(city)}
                    onClick={() => toggleSelection(city, selectedCities, setSelectedCities)}
                    color="blue"
                  />
                ))}
              </div>
            </div>

            {/* University Type */}
            <div className="bg-card rounded-3xl border border-neon-green/30 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-neon-green/10">
                  <Building2 className="h-5 w-5 text-neon-green" />
                </div>
                <h3 className="text-foreground font-bold">Universite Turu</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Devlet", "Vakif"].map((type) => (
                  <QuickChip
                    key={type}
                    label={type}
                    selected={selectedUniTypes.includes(type)}
                    onClick={() => toggleSelection(type, selectedUniTypes, setSelectedUniTypes)}
                    color="green"
                  />
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="bg-card rounded-3xl border border-neon-purple/30 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-neon-purple/10">
                  <Globe className="h-5 w-5 text-neon-purple" />
                </div>
                <h3 className="text-foreground font-bold">Ogretim Dili</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Turkce", "Ingilizce", "Almanca"].map((lang) => (
                  <QuickChip
                    key={lang}
                    label={lang}
                    selected={selectedLanguages.includes(lang)}
                    onClick={() => toggleSelection(lang, selectedLanguages, setSelectedLanguages)}
                    color="purple"
                  />
                ))}
              </div>
            </div>

            {/* Scholarship */}
            <div className="bg-card rounded-3xl border border-neon-pink/30 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-neon-pink/10">
                  <GraduationCap className="h-5 w-5 text-neon-pink" />
                </div>
                <h3 className="text-foreground font-bold">Burs Tercihi</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Tam Burslu", "%75 Burslu", "%50 Burslu", "Ucretli"].map((scholarship) => (
                  <QuickChip
                    key={scholarship}
                    label={scholarship}
                    selected={selectedScholarships.includes(scholarship)}
                    onClick={() => toggleSelection(scholarship, selectedScholarships, setSelectedScholarships)}
                    color="pink"
                  />
                ))}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-card rounded-3xl border border-neon-purple/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-neon-purple/10">
                  <Sparkles className="h-5 w-5 text-neon-purple" />
                </div>
                <h3 className="text-foreground font-bold">Ilgi Alanlarin</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-6">
                Seni heyecanlandiran alanlari sec
              </p>
              
              <div className="flex overflow-x-auto gap-3 pb-2 -mx-2 px-2 scrollbar-hide">
                {interestCategories.map((category) => (
                  <InterestCard
                    key={category.id}
                    icon={category.icon}
                    label={category.label}
                    color={category.color}
                    selected={selectedInterests.includes(category.id)}
                    onClick={() => toggleSelection(category.id, selectedInterests, setSelectedInterests)}
                  />
                ))}
              </div>
            </div>

            {selectedInterests.length > 0 && (
              <div className="bg-neon-green/10 rounded-2xl p-4 border border-neon-green/30">
                <p className="text-neon-green text-sm font-medium text-center">
                  {selectedInterests.length} alan secildi
                </p>
              </div>
            )}
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-card rounded-3xl border border-neon-blue/30 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-neon-blue/10">
                  <TrendingUp className="h-5 w-5 text-neon-blue" />
                </div>
                <h3 className="text-foreground font-bold">Onceliklerin</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-6">
                Senin icin neyin daha onemli oldugunu belirle
              </p>
              
              <div className="space-y-8">
                <PrioritySlider
                  label="Sehir Onemi"
                  value={priorities.city}
                  onChange={(v) => setPriorities(p => ({ ...p, city: v }))}
                  color="blue"
                />
                <PrioritySlider
                  label="Universite Prestiji"
                  value={priorities.prestige}
                  onChange={(v) => setPriorities(p => ({ ...p, prestige: v }))}
                  color="green"
                />
                <PrioritySlider
                  label="Burs Onemi"
                  value={priorities.scholarship}
                  onChange={(v) => setPriorities(p => ({ ...p, scholarship: v }))}
                  color="purple"
                />
                <PrioritySlider
                  label="Bolum Tutkusu"
                  value={priorities.passion}
                  onChange={(v) => setPriorities(p => ({ ...p, passion: v }))}
                  color="pink"
                />
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="relative w-32 h-32 mb-8">
          <div className="absolute inset-0 border-4 border-neon-blue/20 rounded-full" />
          <div className="absolute inset-0 border-4 border-transparent border-t-neon-blue rounded-full animate-spin" />
          <div className="absolute inset-4 border-4 border-transparent border-t-neon-purple rounded-full animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
          <div className="absolute inset-8 border-4 border-transparent border-t-neon-green rounded-full animate-spin" style={{ animationDuration: "2s" }} />
          <Bot className="absolute inset-0 m-auto h-10 w-10 text-neon-blue animate-pulse" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">Analiz Ediliyor</h2>
        <p className="text-muted-foreground text-center">
          Tercih robotumuz sana en uygun bolumleri ariyor...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/study" className="p-2 rounded-full bg-card border border-border">
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </Link>
          <StepIndicator currentStep={currentStep} totalSteps={4} />
          <div className="w-9" />
        </div>
      </header>

      {/* Content */}
      <main className="px-4 py-6">
        {currentStep === 0 && (
          <div className="text-center mb-8">
            <RobotIllustration />
            <h1 className="text-2xl font-bold text-foreground mb-2">Tercih Robotu</h1>
            <p className="text-muted-foreground">
              Sana en uygun bolumleri birlikte bulalim
            </p>
          </div>
        )}

        {currentStep > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-foreground mb-1">
              {currentStep === 1 && "Tercihlerini Belirle"}
              {currentStep === 2 && "Ilgi Alanlarini Sec"}
              {currentStep === 3 && "Onceliklerini Ayarla"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {currentStep === 1 && "Hangi sehir ve universite turunu tercih edersin?"}
              {currentStep === 2 && "Hangi alanlar seni heyecanlandiriyor?"}
              {currentStep === 3 && "Kararlarin icin nelere oncelik veriyorsun?"}
            </p>
          </div>
        )}

        {renderStep()}
      </main>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-xl border-t border-border/50 p-4">
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              type="button"
              onClick={() => setCurrentStep(s => s - 1)}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full bg-card border border-border text-foreground font-bold transition-all active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
              Geri
            </button>
          )}
          
          {currentStep < 3 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(s => s + 1)}
              disabled={!canProceed()}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-bold transition-all active:scale-95 ${
                canProceed()
                  ? "bg-neon-blue text-background shadow-[0_0_30px_rgba(99,179,237,0.4)]"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              Devam
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFindMatches}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink text-background font-bold shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all active:scale-95"
            >
              <Rocket className="h-5 w-5" />
              Bana En Uygun Tercihleri Bul
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
