"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  MapPin, 
  Building2, 
  Calendar,
  Globe,
  Users,
  GraduationCap,
  Banknote,
  Coffee,
  BookOpen,
  Dumbbell,
  Home,
  ChevronRight,
  Star,
  TrendingUp,
  FlaskConical,
  Award
} from "lucide-react"

interface Department {
  id: string
  name: string
  score: number
  ranking: number
  quota: number
  language: string
  isPopular?: boolean
}

interface UniversityData {
  id: string
  name: string
  shortName: string
  city: string
  type: "Devlet" | "Vakif"
  foundationYear: number
  website: string
  studentCount: number
  departmentCount: number
  ranking: number
  tuitionMin: number
  tuitionMax: number
  scholarshipRate: number
  departments: Department[]
  facilities: {
    campusArea: number
    sportsTeams: number
    dormCapacity: number
    laboratories: number
    studentClubs: number
    sportsFacilities: number
  }
}

const universityData: Record<string, UniversityData> = {
  "itu": {
    id: "itu",
    name: "Istanbul Teknik Universitesi",
    shortName: "ITU",
    city: "Istanbul",
    type: "Devlet",
    foundationYear: 1773,
    website: "itu.edu.tr",
    studentCount: 35000,
    departmentCount: 39,
    ranking: 3,
    tuitionMin: 0,
    tuitionMax: 0,
    scholarshipRate: 15,
    departments: [
      { id: "1", name: "Bilgisayar Muhendisligi", score: 489.5, ranking: 1250, quota: 120, language: "Turkce", isPopular: true },
      { id: "2", name: "Yazilim Muhendisligi", score: 485.2, ranking: 1890, quota: 80, language: "Ingilizce", isPopular: true },
      { id: "3", name: "Elektrik-Elektronik Muh.", score: 478.3, ranking: 2450, quota: 150, language: "Turkce", isPopular: true },
      { id: "4", name: "Makine Muhendisligi", score: 472.1, ranking: 3200, quota: 180, language: "Turkce" },
      { id: "5", name: "Insaat Muhendisligi", score: 465.8, ranking: 4100, quota: 200, language: "Turkce" },
      { id: "6", name: "Mimarlik", score: 482.5, ranking: 2100, quota: 90, language: "Turkce", isPopular: true },
      { id: "7", name: "Endustri Muhendisligi", score: 476.9, ranking: 2800, quota: 100, language: "Ingilizce" },
      { id: "8", name: "Kimya Muhendisligi", score: 458.2, ranking: 5200, quota: 120, language: "Turkce" },
    ],
    facilities: {
      campusArea: 2500,
      sportsTeams: 12,
      dormCapacity: 4500,
      laboratories: 85,
      studentClubs: 120,
      sportsFacilities: 8
    }
  },
  "boun": {
    id: "boun",
    name: "Bogazici Universitesi",
    shortName: "BU",
    city: "Istanbul",
    type: "Devlet",
    foundationYear: 1863,
    website: "boun.edu.tr",
    studentCount: 18000,
    departmentCount: 32,
    ranking: 1,
    tuitionMin: 0,
    tuitionMax: 0,
    scholarshipRate: 20,
    departments: [
      { id: "1", name: "Bilgisayar Muhendisligi", score: 498.2, ranking: 450, quota: 85, language: "Ingilizce", isPopular: true },
      { id: "2", name: "Elektrik-Elektronik Muh.", score: 492.5, ranking: 780, quota: 100, language: "Ingilizce", isPopular: true },
      { id: "3", name: "Endustri Muhendisligi", score: 488.1, ranking: 1100, quota: 70, language: "Ingilizce", isPopular: true },
      { id: "4", name: "Makine Muhendisligi", score: 482.3, ranking: 1650, quota: 90, language: "Ingilizce" },
      { id: "5", name: "Ekonomi", score: 485.7, ranking: 1350, quota: 120, language: "Ingilizce", isPopular: true },
    ],
    facilities: {
      campusArea: 480,
      sportsTeams: 1,
      dormCapacity: 480,
      laboratories: 13,
      studentClubs: 42,
      sportsFacilities: 0
    }
  }
}

export default function UniversityDetailPage() {
  const params = useParams()
  const universityId = (params.id as string) || "itu"
  const university = universityData[universityId] || universityData["itu"]
  
  const [isFavorite, setIsFavorite] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  
  const popularDepartments = university.departments.filter(d => d.isPopular)
  
  const infoChips = [
    { icon: MapPin, label: university.city, color: "blue" },
    { icon: Building2, label: university.type, color: "green" },
    { icon: Calendar, label: `${university.foundationYear}`, color: "purple" },
    { icon: Globe, label: university.website, color: "pink" },
  ]
  
  const statsCards = [
    { icon: Users, value: university.studentCount.toLocaleString(), label: "Ogrenci", color: "blue" },
    { icon: GraduationCap, value: university.departmentCount, label: "Bolum", color: "green" },
    { icon: TrendingUp, value: `#${university.ranking}`, label: "Siralama", color: "purple" },
    { icon: Star, value: `%${university.scholarshipRate}`, label: "Burslu", color: "pink" },
  ]

  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    blue: { bg: "bg-neon-blue/20", text: "text-neon-blue", border: "border-neon-blue/30" },
    green: { bg: "bg-neon-green/20", text: "text-neon-green", border: "border-neon-green/30" },
    purple: { bg: "bg-neon-purple/20", text: "text-neon-purple", border: "border-neon-purple/30" },
    pink: { bg: "bg-neon-pink/20", text: "text-neon-pink", border: "border-neon-pink/30" },
  }

  return (
    <main className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link 
            href="/explore"
            className="p-2 rounded-full bg-secondary/50 text-foreground hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg font-bold text-foreground">Universite Detayi</h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-full transition-colors ${
                isFavorite 
                  ? "bg-neon-pink/20 text-neon-pink" 
                  : "bg-secondary/50 text-foreground hover:bg-secondary"
              }`}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
            </button>
            <button
              type="button"
              className="p-2 rounded-full bg-secondary/50 text-foreground hover:bg-secondary transition-colors"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* University Logo Hero */}
      <section className="px-4 py-8">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-neon-blue/30 rounded-3xl blur-xl" />
            <div className="relative w-32 h-32 rounded-3xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border-2 border-neon-blue/50 flex items-center justify-center shadow-lg shadow-neon-blue/20">
              <span className="text-4xl font-black text-neon-blue">{university.shortName}</span>
            </div>
          </div>
          <h2 className="mt-5 text-xl font-bold text-foreground text-center text-balance">
            {university.name}
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">
            Turkiye{"'"}nin onde gelen universiteleri arasinda
          </p>
        </div>
        
        {/* Info Chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {infoChips.map((chip, index) => {
            const colors = colorClasses[chip.color]
            return (
              <div
                key={index}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${colors.bg} border ${colors.border}`}
              >
                <chip.icon className={`h-3.5 w-3.5 ${colors.text}`} />
                <span className={`text-xs font-medium ${colors.text}`}>{chip.label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Stats Cards */}
      <section className="px-4 mb-6">
        <div className="grid grid-cols-4 gap-2">
          {statsCards.map((stat, index) => {
            const colors = colorClasses[stat.color]
            return (
              <div
                key={index}
                className={`flex flex-col items-center p-3 rounded-2xl ${colors.bg} border ${colors.border}`}
              >
                <stat.icon className={`h-5 w-5 ${colors.text} mb-1`} />
                <span className={`text-lg font-bold ${colors.text}`}>{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Popular Departments */}
      <section className="mb-6">
        <div className="flex items-center justify-between px-4 mb-3">
          <h3 className="text-lg font-bold text-foreground">Populer Bolumler</h3>
          <button type="button" className="text-neon-blue text-sm font-medium">
            Tumu
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
          {popularDepartments.map((dept) => (
            <Link
              key={dept.id}
              href={`/department/${dept.id}`}
              className="flex-shrink-0 w-48 p-4 rounded-2xl bg-card border border-border/50 hover:border-neon-blue/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-neon-blue/20 flex items-center justify-center">
                  <GraduationCap className="h-4 w-4 text-neon-blue" />
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  dept.language === "Ingilizce" 
                    ? "bg-neon-purple/20 text-neon-purple" 
                    : "bg-secondary text-muted-foreground"
                }`}>
                  {dept.language}
                </span>
              </div>
              <h4 className="font-semibold text-foreground text-sm leading-tight line-clamp-2">
                {dept.name}
              </h4>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-neon-green font-medium">{dept.score} puan</span>
                <span className="text-xs text-muted-foreground">#{dept.ranking}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* All Departments */}
      <section className="px-4 mb-6">
        <button
          type="button"
          onClick={() => setActiveSection(activeSection === "departments" ? null : "departments")}
          className="w-full flex items-center justify-between p-4 rounded-2xl bg-card border border-border/50 mb-2"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-blue/20 flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-neon-blue" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-foreground">Tum Bolumler</h3>
              <p className="text-xs text-muted-foreground">{university.departmentCount} bolum mevcut</p>
            </div>
          </div>
          <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform ${
            activeSection === "departments" ? "rotate-90" : ""
          }`} />
        </button>
        
        {activeSection === "departments" && (
          <div className="space-y-2 mt-2">
            {university.departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/department/${dept.id}`}
                className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border/30 hover:border-neon-blue/30 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-foreground text-sm">{dept.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-neon-green">{dept.score} puan</span>
                    <span className="text-xs text-muted-foreground">Kontenjan: {dept.quota}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    dept.language === "Ingilizce" 
                      ? "bg-neon-purple/20 text-neon-purple" 
                      : "bg-secondary text-muted-foreground"
                  }`}>
                    {dept.language}
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Scholarship & Fees */}
      <section className="px-4 mb-6">
        <button
          type="button"
          onClick={() => setActiveSection(activeSection === "fees" ? null : "fees")}
          className="w-full flex items-center justify-between p-4 rounded-2xl bg-card border border-border/50 mb-2"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-green/20 flex items-center justify-center">
              <Banknote className="h-5 w-5 text-neon-green" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-foreground">Burs & Ucretler</h3>
              <p className="text-xs text-muted-foreground">
                {university.type === "Devlet" ? "Devlet universitesi - Ucretsiz" : "Vakif universitesi"}
              </p>
            </div>
          </div>
          <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform ${
            activeSection === "fees" ? "rotate-90" : ""
          }`} />
        </button>
        
        {activeSection === "fees" && (
          <div className="p-4 rounded-xl bg-secondary/50 border border-border/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Yillik Ucret</span>
              <span className="text-sm font-semibold text-neon-green">
                {university.tuitionMin === 0 ? "Ucretsiz" : `${university.tuitionMin.toLocaleString()} - ${university.tuitionMax.toLocaleString()} TL`}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Burslu Ogrenci Orani</span>
              <span className="text-sm font-semibold text-neon-purple">%{university.scholarshipRate}</span>
            </div>
            <div className="pt-2 border-t border-border/30">
              <p className="text-xs text-muted-foreground">
                * Burs imkanlari basari siralamasina gore degiskenlik gosterebilir.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Campus Life */}
      <section className="px-4 mb-6">
        <button
          type="button"
          onClick={() => setActiveSection(activeSection === "campus" ? null : "campus")}
          className="w-full flex items-center justify-between p-4 rounded-2xl bg-card border border-border/50 mb-2"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-purple/20 flex items-center justify-center">
              <Coffee className="h-5 w-5 text-neon-purple" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-foreground">Kampus Yasami</h3>
              <p className="text-xs text-muted-foreground">Tesis ve imkanlar</p>
            </div>
          </div>
          <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform ${
            activeSection === "campus" ? "rotate-90" : ""
          }`} />
        </button>
        
        {activeSection === "campus" && (
          <div className="p-4 rounded-xl bg-secondary/50 border border-border/30 space-y-4">
            {/* Primary Stats - Large Cards */}
            <div className="grid grid-cols-2 gap-3">
              {/* Ogrenci Kulupleri */}
              <div className="p-4 rounded-2xl bg-neon-purple/10 border border-neon-purple/30">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-4 w-4 text-neon-purple" />
                  <span className="text-xs text-muted-foreground">Ogrenci Kulupleri</span>
                </div>
                <p className="text-2xl font-black text-neon-purple">{university.facilities.studentClubs}</p>
                <p className="text-xs text-muted-foreground mt-1">aktif kulup</p>
              </div>
              
              {/* Yurt Kapasitesi */}
              <div className="p-4 rounded-2xl bg-neon-blue/10 border border-neon-blue/30">
                <div className="flex items-center gap-2 mb-2">
                  <Home className="h-4 w-4 text-neon-blue" />
                  <span className="text-xs text-muted-foreground">Yurt Kapasitesi</span>
                </div>
                <p className="text-2xl font-black text-neon-blue">{university.facilities.dormCapacity.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">ogrenci</p>
              </div>
            </div>

            {/* Secondary Stats - Smaller Items */}
            <div className="space-y-2">
              {/* Laboratuvarlar */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-card/50 border border-border/30">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neon-green/15 flex items-center justify-center">
                    <FlaskConical className="h-4 w-4 text-neon-green" />
                  </div>
                  <span className="text-sm text-foreground">Laboratuvarlar</span>
                </div>
                <span className="text-sm font-bold text-neon-green">{university.facilities.laboratories}</span>
              </div>

              {/* Spor Takimlari */}
              {university.facilities.sportsTeams > 0 && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-card/50 border border-border/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center">
                      <Award className="h-4 w-4 text-amber-400" />
                    </div>
                    <span className="text-sm text-foreground">Spor Takimlari</span>
                  </div>
                  <span className="text-sm font-bold text-amber-400">{university.facilities.sportsTeams}</span>
                </div>
              )}

              {/* Spor Tesisleri */}
              {university.facilities.sportsFacilities > 0 && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-card/50 border border-border/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neon-pink/15 flex items-center justify-center">
                      <Dumbbell className="h-4 w-4 text-neon-pink" />
                    </div>
                    <span className="text-sm text-foreground">Spor Tesisleri</span>
                  </div>
                  <span className="text-sm font-bold text-neon-pink">{university.facilities.sportsFacilities}</span>
                </div>
              )}

              {/* Kampus Alani */}
              {university.facilities.campusArea > 0 && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-card/50 border border-border/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neon-blue/15 flex items-center justify-center">
                      <MapPin className="h-4 w-4 text-neon-blue" />
                    </div>
                    <span className="text-sm text-foreground">Kampus Alani</span>
                  </div>
                  <span className="text-sm font-bold text-neon-blue">{university.facilities.campusArea.toLocaleString()} m²</span>
                </div>
              )}
            </div>

            {/* Empty State for missing facilities */}
            {university.facilities.sportsFacilities === 0 && university.facilities.sportsTeams === 0 && (
              <p className="text-xs text-muted-foreground text-center py-2">
                Spor tesisleri bilgisi henuz eklenmemis
              </p>
            )}
          </div>
        )}
      </section>

      {/* View All Departments Button */}
      <section className="px-4">
        <Link
          href={`/university/${university.id}/departments`}
          className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-neon-blue text-background font-bold text-lg shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50 transition-shadow"
        >
          <GraduationCap className="h-5 w-5" />
          Tum Bolumleri Gor
        </Link>
      </section>
    </main>
  )
}
