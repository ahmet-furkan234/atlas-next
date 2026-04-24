"use client"

import React from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Target, 
  Bot, 
  Heart, 
  BarChart3, 
  Clock, 
  BookOpen, 
  Shield, 
  Sparkles, 
  Code2,
  ExternalLink,
  Mail,
  FileText,
  Scale
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

const features = [
  { icon: Bot, label: "Tercih Robotu", color: "neon-green" },
  { icon: Heart, label: "Favoriler & Karsilastirma", color: "neon-pink" },
  { icon: BarChart3, label: "Ilerleme Takibi", color: "neon-blue" },
  { icon: Clock, label: "Pomodoro & Gunluk Hedefler", color: "neon-purple" },
  { icon: BookOpen, label: "Kaynak ve Not Yonetimi", color: "cyan-400" },
]

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`p-5 rounded-3xl border border-border/50 bg-card/50 backdrop-blur-xl ${className}`}>
      {children}
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/study" className="p-2 -ml-2 rounded-xl hover:bg-muted/50 transition-colors">
            <ArrowLeft className="h-6 w-6 text-foreground" />
          </Link>
          <h1 className="text-lg font-bold text-foreground">Hakkinda</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Hero - App Logo & Version */}
        <div className="flex flex-col items-center text-center py-8">
          {/* Glowing Logo */}
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink rounded-3xl blur-2xl opacity-50 animate-pulse" />
            <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[2px]">
              <div className="w-full h-full rounded-3xl bg-card flex items-center justify-center">
                <span className="text-4xl font-black bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                  A
                </span>
              </div>
            </div>
          </div>
          
          <h2 className="text-2xl font-black text-foreground mb-1">Atlas</h2>
          <p className="text-muted-foreground text-sm">v1.0.0</p>
        </div>

        {/* Purpose Card */}
        <GlassCard>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-neon-blue/20">
              <Target className="w-6 h-6 text-neon-blue" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground mb-2">Uygulamanin Amaci</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Bu uygulama, YKS surecinde ogrencilerin dogru tercihler yapmasini, hedeflerini yonetmesini ve calismalarini daha verimli planlamasini saglamak icin gelistirilmistir.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Features Card */}
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-neon-purple/20">
              <Sparkles className="w-6 h-6 text-neon-purple" />
            </div>
            <h3 className="font-bold text-foreground">One Cikan Ozellikler</h3>
          </div>
          
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full bg-${feature.color} shadow-[0_0_8px_rgba(var(--${feature.color}),0.5)]`} />
                <feature.icon className={`w-4 h-4 text-${feature.color}`} />
                <span className="text-sm text-foreground">{feature.label}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Data Source Card */}
        <GlassCard>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-neon-green/20">
              <Shield className="w-6 h-6 text-neon-green" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground mb-2">Veri Kaynagi & Guven</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Veriler YOK Atlas ve resmi kaynaklara dayanmaktadir. Amac bilgilendirme olup, nihai tercih sorumlulugu kullaniciya aittir.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Developer Card */}
        <GlassCard>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-neon-pink/20">
              <Code2 className="w-6 h-6 text-neon-pink" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground mb-2">Gelistirici & Vizyon</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Bu proje, ogrenciler icin modern, hizli ve motive edici bir YKS deneyimi olusturmak amaciyla gelistirilmistir. Surekli olarak yeni ozellikler eklenmektedir.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Links Section */}
        <div className="space-y-3">
          <Link 
            href="/privacy" 
            className="flex items-center justify-between p-4 rounded-2xl border border-border/50 bg-card/30 hover:bg-card/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <span className="text-foreground font-medium">Gizlilik Politikasi</span>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </Link>
          
          <Link 
            href="/terms" 
            className="flex items-center justify-between p-4 rounded-2xl border border-border/50 bg-card/30 hover:bg-card/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Scale className="w-5 h-5 text-muted-foreground" />
              <span className="text-foreground font-medium">Kullanim Sartlari</span>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </Link>
          
          <Link 
            href="/feedback" 
            className="flex items-center justify-between p-4 rounded-2xl border border-border/50 bg-card/30 hover:bg-card/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <span className="text-foreground font-medium">Geri Bildirim Gonder</span>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </Link>
        </div>

        {/* Footer */}
        <div className="text-center pt-6 pb-4">
          <p className="text-sm text-muted-foreground/60">
            © 2026 Atlas. Tum haklari saklidir.
          </p>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}
