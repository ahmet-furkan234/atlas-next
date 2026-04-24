"use client"

import React from "react"
import Link from "next/link"
import { 
  Calculator, 
  Bot, 
  Settings, 
  Info, 
  Timer, 
  BookOpen, 
  Target, 
  TrendingUp,
  FileText,
  Calendar,
  Bell,
  HelpCircle
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

interface ToolItem {
  id: string
  icon: React.ElementType
  title: string
  description: string
  color: "blue" | "green" | "purple" | "pink" | "orange" | "cyan"
  href: string
}

const mainTools: ToolItem[] = [
  {
    id: "calculator",
    icon: Calculator,
    title: "Puan Hesapla",
    description: "TYT & AYT puanını hesapla",
    color: "blue",
    href: "/calculator"
  },
  {
    id: "preference",
    icon: Bot,
    title: "Tercih Robotu",
    description: "Sana uygun bölümleri bul",
    color: "green",
    href: "/preference-robot"
  },
  {
    id: "settings",
    icon: Settings,
    title: "Ayarlar",
    description: "Uygulama tercihlerini düzenle",
    color: "purple",
    href: "/settings"
  },
  {
    id: "about",
    icon: Info,
    title: "Hakkında",
    description: "Uygulama bilgileri",
    color: "pink",
    href: "/about"
  },
]

const studyTools: ToolItem[] = [
  {
    id: "pomodoro",
    icon: Timer,
    title: "Pomodoro",
    description: "Odaklanma zamanlayıcısı",
    color: "orange",
    href: "/pomodoro"
  },
  {
    id: "notes",
    icon: FileText,
    title: "Notlarım",
    description: "Ders notlarını kaydet",
    color: "cyan",
    href: "/notes"
  },
  {
    id: "goals",
    icon: Target,
    title: "Hedefler",
    description: "Günlük hedeflerini belirle",
    color: "green",
    href: "/goals"
  },
  {
    id: "progress",
    icon: TrendingUp,
    title: "İlerleme",
    description: "Çalışma istatistiklerin",
    color: "blue",
    href: "/tools/progress"
  },
]

const otherTools: ToolItem[] = [
  {
    id: "calendar",
    icon: Calendar,
    title: "Takvim",
    description: "Sınav takvimi",
    color: "purple",
    href: "/calendar"
  },
  {
    id: "notifications",
    icon: Bell,
    title: "Bildirimler",
    description: "Hatırlatma ayarları",
    color: "pink",
    href: "/notifications"
  },
  {
    id: "resources",
    icon: BookOpen,
    title: "Kaynaklar",
    description: "Faydalı kaynaklar",
    color: "orange",
    href: "/resources"
  },
  {
    id: "help",
    icon: HelpCircle,
    title: "Yardım",
    description: "SSS ve destek",
    color: "cyan",
    href: "/help"
  },
]

const colorClasses = {
  blue: {
    bg: "bg-[oklch(0.7_0.2_250/0.15)]",
    border: "border-[oklch(0.7_0.2_250/0.3)]",
    icon: "text-[oklch(0.7_0.2_250)]",
    glow: "shadow-[0_0_20px_oklch(0.7_0.2_250/0.2)]"
  },
  green: {
    bg: "bg-[oklch(0.75_0.22_145/0.15)]",
    border: "border-[oklch(0.75_0.22_145/0.3)]",
    icon: "text-[oklch(0.75_0.22_145)]",
    glow: "shadow-[0_0_20px_oklch(0.75_0.22_145/0.2)]"
  },
  purple: {
    bg: "bg-[oklch(0.7_0.2_300/0.15)]",
    border: "border-[oklch(0.7_0.2_300/0.3)]",
    icon: "text-[oklch(0.7_0.2_300)]",
    glow: "shadow-[0_0_20px_oklch(0.7_0.2_300/0.2)]"
  },
  pink: {
    bg: "bg-[oklch(0.7_0.2_340/0.15)]",
    border: "border-[oklch(0.7_0.2_340/0.3)]",
    icon: "text-[oklch(0.7_0.2_340)]",
    glow: "shadow-[0_0_20px_oklch(0.7_0.2_340/0.2)]"
  },
  orange: {
    bg: "bg-[oklch(0.75_0.18_60/0.15)]",
    border: "border-[oklch(0.75_0.18_60/0.3)]",
    icon: "text-[oklch(0.75_0.18_60)]",
    glow: "shadow-[0_0_20px_oklch(0.75_0.18_60/0.2)]"
  },
  cyan: {
    bg: "bg-[oklch(0.75_0.15_200/0.15)]",
    border: "border-[oklch(0.75_0.15_200/0.3)]",
    icon: "text-[oklch(0.75_0.15_200)]",
    glow: "shadow-[0_0_20px_oklch(0.75_0.15_200/0.2)]"
  },
}

function ToolCard({ tool }: { tool: ToolItem }) {
  const colors = colorClasses[tool.color]
  
  return (
    <Link
      href={tool.href}
      className={`
        relative flex flex-col items-center justify-center p-4 aspect-square
        rounded-3xl border ${colors.bg} ${colors.border}
        transition-all duration-300 active:scale-95
        hover:${colors.glow}
      `}
    >
      <div className={`p-3 rounded-2xl ${colors.bg} mb-3`}>
        <tool.icon className={`h-8 w-8 ${colors.icon}`} />
      </div>
      <h3 className="text-foreground font-bold text-sm text-center leading-tight">
        {tool.title}
      </h3>
      <p className="text-muted-foreground text-xs text-center mt-1 leading-tight line-clamp-2">
        {tool.description}
      </p>
    </Link>
  )
}

function ToolSection({ title, tools }: { title: string; tools: ToolItem[] }) {
  return (
    <section className="mb-6">
      <h2 className="text-lg font-bold text-foreground mb-3 px-1">{title}</h2>
      <div className="grid grid-cols-2 gap-3">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  )
}

export default function StudyPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground">Araçlar</h1>
        <p className="text-muted-foreground text-sm mt-1">Çalışma ve hesaplama araçları</p>
      </header>

      {/* Content */}
      <main className="px-4 py-6">
        <ToolSection title="Ana Araçlar" tools={mainTools} />
        <ToolSection title="Çalışma Araçları" tools={studyTools} />
        <ToolSection title="Diğer" tools={otherTools} />
      </main>

      <BottomNavigation />
    </div>
  )
}
