"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin, Heart, Share2, GraduationCap, Users, Award, TrendingUp, BookOpen, Star, Calendar, ExternalLink, X, Zap, Target, ArrowUpRight, ArrowDownRight, Sparkles, Swords, ChevronDown, User, Globe } from "lucide-react"
import { CircularProgress } from "@/components/circular-progress"
import { TabBar } from "@/components/tab-bar"
import { BottomNavigation } from "@/components/bottom-navigation"

const tabs = [
  { id: "general", label: "Genel" },
  { id: "academic", label: "Akademik Kadro" },
  { id: "scores", label: "Net Puanları" },
]

// Mock department data
const departmentData = {
  id: "1",
  name: "Yazılım Mühendisliği",
  university: "İstanbul Teknik Üniversitesi",
  universityShort: "İTÜ",
  city: "İstanbul",
  type: "Devlet",
  quota: 80,
  filledQuota: 80,
  baseScore: 489.234,
  ranking: 12450,
  yearlyChange: "+2.5%",
  duration: "4 Yıl",
  language: "İngilizce",
  facultyCount: 45,
  studentCount: 320,
  graduationRate: 92,
  employmentRate: 94,
}

// User's mock data for comparison
const userData = {
  score: 495.500,
  ranking: 10200,
  tytTurkce: 32,
  tytMat: 28,
  aytMat: 35,
  aytFizik: 12,
}

// Chance calculation
const calculateChance = () => {
  const scoreDiff = userData.score - departmentData.baseScore
  const rankingDiff = departmentData.ranking - userData.ranking
  
  if (scoreDiff > 10 && rankingDiff > 2000) return { percentage: 92, level: "high", label: "Yuksek Sans" }
  if (scoreDiff > 5 && rankingDiff > 1000) return { percentage: 78, level: "high", label: "Iyi Sans" }
  if (scoreDiff > 0 || rankingDiff > 0) return { percentage: 55, level: "medium", label: "Orta Sans" }
  if (scoreDiff > -10) return { percentage: 35, level: "low", label: "Riskli" }
  return { percentage: 15, level: "low", label: "Dusuk Sans" }
}

// Quick academic profile (typical admitted student)
const academicProfile = [
  { label: "AYT Matematik", value: "35.5 net", color: "neon-blue" },
  { label: "TYT Turkce", value: "32 net", color: "neon-green" },
  { label: "AYT Fizik", value: "11.2 net", color: "neon-purple" },
]

// Trend data
const trendData = {
  direction: "up",
  percentage: 2.5,
  years: 5,
  description: "Son 5 yilda %2.5 daha zorlasti",
}

// Staff statistics
type StaffStats = {
  total: number
  teachingStaff: number
  docent: number
  researchAssistant: number
  professor: number
  foreignAcademic: number
  doctorLecturer: number
}

const staffStats: StaffStats = {
  total: 45,
  teachingStaff: 12,
  docent: 8,
  researchAssistant: 10,
  professor: 6,
  foreignAcademic: 3,
  doctorLecturer: 6,
}

const staffLabels: { key: keyof StaffStats; label: string; icon: React.ReactNode; color: string }[] = [
  { key: "professor",         label: "Profesor",                icon: <Award className="w-4 h-4" />,          color: "neon-purple" },
  { key: "docent",            label: "Docent",                  icon: <Star className="w-4 h-4" />,           color: "neon-blue" },
  { key: "doctorLecturer",    label: "Doktor Ogretim Uyesi",    icon: <GraduationCap className="w-4 h-4" />,  color: "neon-green" },
  { key: "teachingStaff",     label: "Ogretim Elemani",         icon: <Users className="w-4 h-4" />,          color: "neon-blue" },
  { key: "researchAssistant", label: "Arastirma Gorevlisi",     icon: <BookOpen className="w-4 h-4" />,       color: "neon-pink" },
  { key: "foreignAcademic",   label: "Yabanci Uyruklu",         icon: <Globe className="w-4 h-4" />,          color: "amber-400" },
]

const academicStaff = [
  { name: "Prof. Dr. Ahmet Yılmaz", title: "Bölüm Başkanı", specialty: "Yapay Zeka" },
  { name: "Doç. Dr. Elif Kaya", title: "Öğretim Üyesi", specialty: "Veri Bilimi" },
  { name: "Dr. Öğr. Üyesi Mehmet Demir", title: "Öğretim Üyesi", specialty: "Siber Güvenlik" },
  { name: "Prof. Dr. Zeynep Arslan", title: "Öğretim Üyesi", specialty: "Yazılım Mimarisi" },
  { name: "Doç. Dr. Can Özkan", title: "Öğretim Üyesi", specialty: "Mobil Uygulama" },
]

const netScores = [
  { year: "2024", score: 489.234, ranking: 12450 },
  { year: "2023", score: 478.567, ranking: 14200 },
  { year: "2022", score: 465.890, ranking: 16800 },
  { year: "2021", score: 452.123, ranking: 19500 },
  { year: "2020", score: 445.678, ranking: 21000 },
]

// Chance Indicator Component
function ChanceIndicator({ chance }: { chance: { percentage: number; level: string; label: string } }) {
  const [animatedWidth, setAnimatedWidth] = useState(0)
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedWidth(chance.percentage), 100)
    return () => clearTimeout(timer)
  }, [chance.percentage])
  
  const colors = {
    high: { bg: "from-neon-green/20 to-neon-green/5", bar: "from-neon-green to-emerald-400", text: "text-neon-green", glow: "shadow-[0_0_20px_rgba(132,204,22,0.5)]" },
    medium: { bg: "from-yellow-500/20 to-yellow-500/5", bar: "from-yellow-400 to-orange-400", text: "text-yellow-400", glow: "shadow-[0_0_20px_rgba(250,204,21,0.5)]" },
    low: { bg: "from-red-500/20 to-red-500/5", bar: "from-red-500 to-orange-500", text: "text-red-500", glow: "shadow-[0_0_20px_rgba(239,68,68,0.5)]" },
  }
  
  const style = colors[chance.level as keyof typeof colors]
  
  return (
    <div className={`p-4 rounded-3xl border border-border/50 bg-gradient-to-br ${style.bg}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Zap className={`w-5 h-5 ${style.text}`} />
          <span className="font-bold text-foreground">Sans Durumu</span>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${style.text} bg-background/50`}>
          {chance.label}
        </span>
      </div>
      
      {/* XP Bar Style Progress */}
      <div className="relative h-8 rounded-full bg-muted/50 overflow-hidden">
        <div 
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${style.bar} ${style.glow} transition-all duration-1000 ease-out`}
          style={{ width: `${animatedWidth}%` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] animate-pulse" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-black text-white drop-shadow-lg">%{chance.percentage}</span>
        </div>
      </div>
      
      {/* Supportive micro text */}
      <p className={`mt-3 text-sm ${style.text} font-medium`}>
        {chance.level === "high" && "Bu bolum icin guclu bir sansin var!"}
        {chance.level === "medium" && "Sinirdasin ama mumkun. Biraz daha calisirsan sansin artar."}
        {chance.level === "low" && "Riskli bir tercih olabilir, alternatiflerini degerlendir."}
      </p>
    </div>
  )
}

// Compare Modal Component
function CompareModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null
  
  const comparisons = [
    { label: "Senin Puanin", value: userData.score.toFixed(3), color: "neon-blue", isUser: true },
    { label: "Taban Puan", value: departmentData.baseScore.toFixed(3), color: "neon-purple", isUser: false },
    { label: "Ortalama Puan", value: "492.150", color: "neon-green", isUser: false },
  ]
  
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card rounded-t-3xl p-6 pb-8 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-4" />
        
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">Benimle Kiyasla</h3>
          <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-muted/50">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        
        <div className="space-y-4">
          {comparisons.map((item, index) => (
            <div key={index} className="relative">
              <div className={`flex items-center justify-between p-4 rounded-2xl border ${item.isUser ? `border-${item.color}/50 bg-${item.color}/10` : "border-border/50 bg-card"}`}>
                <span className="text-muted-foreground">{item.label}</span>
                <span className={`text-xl font-bold text-${item.color}`}>{item.value}</span>
              </div>
              {item.isUser && (
                <div className={`absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-${item.color} text-xs font-bold text-black`}>
                  SEN
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Visual comparison bars */}
        <div className="mt-6 space-y-3">
          <p className="text-sm text-muted-foreground mb-2">Gorsel Karsilastirma</p>
          {comparisons.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-20 truncate">{item.label}</span>
              <div className="flex-1 h-3 rounded-full bg-muted/50 overflow-hidden">
                <div 
                  className={`h-full rounded-full bg-${item.color} ${item.isUser ? "shadow-[0_0_10px_rgba(59,130,246,0.5)]" : ""}`}
                  style={{ width: `${(parseFloat(item.value) / 500) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 rounded-2xl bg-neon-green/10 border border-neon-green/30">
          <p className="text-sm text-neon-green font-medium">
            Puanin taban puanin {(userData.score - departmentData.baseScore).toFixed(3)} puan ustunde!
          </p>
        </div>
      </div>
    </div>
  )
}

export default function DepartmentDetailPage() {
  const [activeTab, setActiveTab] = useState("general")
  const [isFavorite, setIsFavorite] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const [showCompareModal, setShowCompareModal] = useState(false)
  const [staffExpanded, setStaffExpanded] = useState(false)
  
  const chance = calculateChance()

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="relative">
        {/* Background gradient */}
        <div 
          className="absolute inset-0 h-64"
          style={{
            background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)",
          }}
        />
        
        {/* Top bar */}
        <div className="relative flex items-center justify-between p-4">
          <Link 
            href="/explore"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm"
            >
              <Heart 
                className={`w-5 h-5 transition-colors ${isFavorite ? "fill-neon-pink text-neon-pink" : "text-foreground"}`} 
              />
            </button>
            <Link
              href={`/compare?a=${departmentData.id}`}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-neon-purple/20 backdrop-blur-sm"
            >
              <Swords className="w-5 h-5 text-neon-purple" />
            </Link>
            <button
              type="button"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm"
            >
              <Share2 className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* University logo and info */}
        <div className="relative flex flex-col items-center px-6 pt-4 pb-6">
          {/* Logo */}
          <div 
            className="w-24 h-24 rounded-3xl flex items-center justify-center text-3xl font-black mb-4"
            style={{
              background: "linear-gradient(135deg, var(--neon-blue), var(--neon-purple))",
              boxShadow: "0 8px 32px rgba(59, 130, 246, 0.3)",
            }}
          >
            <span className="text-white">{departmentData.universityShort}</span>
          </div>

          {/* Department name */}
          <h1 className="text-2xl font-bold text-foreground text-center mb-2 text-balance">
            {departmentData.name}
          </h1>
          
          {/* University name */}
          <p className="text-base text-muted-foreground mb-3">
            {departmentData.university}
          </p>

          {/* Location and type badges */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-neon-blue/20 text-neon-blue text-sm font-medium">
              <MapPin className="w-3.5 h-3.5" />
              {departmentData.city}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-neon-green/20 text-neon-green text-sm font-medium">
              {departmentData.type}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-neon-purple/20 text-neon-purple text-sm font-medium">
              {departmentData.language}
            </span>
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Content */}
      <div className="p-4">
        {activeTab === "general" && (
          <div className="space-y-6">
            {/* Chance Indicator - Gamified XP Bar */}
            <ChanceIndicator chance={chance} />
            
            {/* Compare With Me Button */}
            <button
              type="button"
              onClick={() => setShowCompareModal(true)}
              className="w-full p-4 rounded-2xl border border-neon-blue/50 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98] hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            >
              <Target className="w-5 h-5 text-neon-blue" />
              <span className="font-bold text-foreground">Benimle Kiyasla</span>
              <Sparkles className="w-4 h-4 text-neon-purple" />
            </button>
            
            {/* Trend Insight Card */}
            <div className="p-4 rounded-3xl border border-border/50 bg-gradient-to-br from-neon-purple/10 to-neon-pink/5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-neon-purple" />
                  <span className="font-bold text-foreground">Zorluk Trendi</span>
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${trendData.direction === "up" ? "bg-red-500/20 text-red-400" : "bg-neon-green/20 text-neon-green"}`}>
                  {trendData.direction === "up" ? (
                    <ArrowUpRight className="w-4 h-4 animate-pulse" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 animate-pulse" />
                  )}
                  <span className="text-sm font-bold">%{trendData.percentage}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{trendData.description}</p>
            </div>
            
            {/* Quick Academic Profile */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground">Tipik Ogrenci Profili</h3>
              <div className="flex flex-wrap gap-2">
                {academicProfile.map((item, index) => (
                  <div 
                    key={index}
                    className={`px-4 py-2 rounded-full border border-${item.color}/30 bg-${item.color}/10`}
                  >
                    <span className="text-xs text-muted-foreground">{item.label}: </span>
                    <span className={`text-sm font-bold text-${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Quick stats circles */}
            <div className="grid grid-cols-3 gap-4">
              <CircularProgress
                value={departmentData.filledQuota}
                max={departmentData.quota}
                color="var(--neon-blue)"
                label="Kontenjan"
                sublabel="Doluluk"
              />
              <CircularProgress
                value={departmentData.graduationRate}
                max={100}
                color="var(--neon-green)"
                label="Mezuniyet"
                sublabel="Oranı"
              />
              <CircularProgress
                value={departmentData.employmentRate}
                max={100}
                color="var(--neon-purple)"
                label="İstihdam"
                sublabel="Oranı"
              />
            </div>

            {/* Score and ranking badges */}
            <div className="grid grid-cols-2 gap-3">
              <div 
                className="p-4 rounded-3xl border border-neon-blue/30"
                style={{ background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-neon-blue" />
                  <span className="text-sm text-muted-foreground">Taban Puan</span>
                </div>
                <p className="text-2xl font-bold text-neon-blue">{departmentData.baseScore.toFixed(2)}</p>
                <span className="text-xs text-neon-green font-medium">{departmentData.yearlyChange}</span>
              </div>

              <div 
                className="p-4 rounded-3xl border border-neon-purple/30"
                style={{ background: "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-neon-purple" />
                  <span className="text-sm text-muted-foreground">Sıralama</span>
                </div>
                <p className="text-2xl font-bold text-neon-purple">{departmentData.ranking.toLocaleString()}</p>
                <span className="text-xs text-muted-foreground">kişi</span>
              </div>
            </div>

            {/* Info cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-card border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-blue/20 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-neon-blue" />
                  </div>
                  <span className="text-foreground font-medium">Eğitim Süresi</span>
                </div>
                <span className="text-muted-foreground">{departmentData.duration}</span>
              </div>

              {/* Akademik Kadro - Expandable */}
              <div className="rounded-2xl bg-card border border-border/50 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setStaffExpanded(v => !v)}
                  className="w-full flex items-center justify-between p-4 hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-neon-green/20 flex items-center justify-center">
                      <Users className="w-5 h-5 text-neon-green" />
                    </div>
                    <div className="text-left">
                      <span className="text-foreground font-medium block">Akademik Kadro</span>
                      <span className="text-xs text-muted-foreground">Toplam {staffStats.total} kisi</span>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${staffExpanded ? "rotate-180" : ""}`} />
                </button>
                
                {/* Expanded content */}
                {staffExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-border/30">
                    <div className="space-y-2">
                      {staffLabels.map((item) => (
                        <div
                          key={item.key}
                          className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-secondary/20"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 rounded-lg bg-${item.color}/15 flex items-center justify-center text-${item.color}`}>
                              {item.icon}
                            </div>
                            <span className="text-sm text-foreground">{item.label}</span>
                          </div>
                          <span className={`text-sm font-bold text-${item.color}`}>
                            {staffStats[item.key]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-card border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-purple/20 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-neon-purple" />
                  </div>
                  <span className="text-foreground font-medium">Aktif Öğrenci</span>
                </div>
                <span className="text-muted-foreground">{departmentData.studentCount} kişi</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "academic" && (
          <div className="space-y-3">
            {academicStaff.map((staff, index) => (
              <div 
                key={index} 
                className="p-4 rounded-2xl bg-card border border-border/50"
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold"
                    style={{
                      background: `linear-gradient(135deg, ${index % 2 === 0 ? "var(--neon-blue)" : "var(--neon-purple)"}, ${index % 2 === 0 ? "var(--neon-purple)" : "var(--neon-pink)"})`,
                    }}
                  >
                    <span className="text-white">{staff.name.split(" ").slice(-1)[0][0]}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-foreground font-semibold">{staff.name}</h3>
                    <p className="text-sm text-muted-foreground">{staff.title}</p>
                    <span className="inline-block mt-2 px-2 py-1 rounded-full bg-neon-green/20 text-neon-green text-xs font-medium">
                      {staff.specialty}
                    </span>
                  </div>
                  <button type="button" className="p-2 rounded-xl hover:bg-muted/50 transition-colors">
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "scores" && (
          <div className="space-y-4">
            {/* Score trend header */}
            <div className="p-4 rounded-2xl bg-card border border-border/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-foreground font-semibold">Puan Trendi</h3>
                <span className="px-2 py-1 rounded-full bg-neon-green/20 text-neon-green text-xs font-medium">
                  Yükseliyor
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Son 5 yılda taban puan ortalama %2.4 artış gösterdi
              </p>
            </div>

            {/* Year by year scores */}
            <div className="space-y-3">
              {netScores.map((item, index) => (
                <div 
                  key={item.year}
                  className={`p-4 rounded-2xl border ${index === 0 ? "bg-neon-blue/10 border-neon-blue/30" : "bg-card border-border/50"}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${
                          index === 0 ? "bg-neon-blue text-white" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {item.year.slice(2)}
                      </div>
                      <div>
                        <p className={`font-semibold ${index === 0 ? "text-neon-blue" : "text-foreground"}`}>
                          {item.score.toFixed(3)}
                        </p>
                        <p className="text-xs text-muted-foreground">Taban Puan</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${index === 0 ? "text-neon-purple" : "text-foreground"}`}>
                        {item.ranking.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">Sıralama</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fixed bottom button */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
        <button
          type="button"
          onClick={() => setIsAdded(!isAdded)}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all active:scale-[0.98] ${
            isAdded
              ? "bg-neon-green text-black"
              : "bg-neon-blue text-white"
          }`}
          style={{
            boxShadow: isAdded 
              ? "0 8px 32px rgba(132, 204, 22, 0.4)"
              : "0 8px 32px rgba(59, 130, 246, 0.4)",
          }}
        >
          {isAdded ? (
            <span className="flex items-center justify-center gap-2">
              <Star className="w-5 h-5 fill-current" />
              Listeme Eklendi
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5" />
              Listeme Ekle
            </span>
          )}
        </button>
      </div>

      <BottomNavigation />
      
      {/* Compare Modal */}
      <CompareModal isOpen={showCompareModal} onClose={() => setShowCompareModal(false)} />
    </div>
  )
}
