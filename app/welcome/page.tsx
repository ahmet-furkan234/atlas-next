"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function WelcomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center px-6">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 via-background to-neon-purple/20" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-neon-purple/10 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl animate-pulse delay-500" />

      {/* Content */}
      <div className={`relative z-10 flex flex-col items-center text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        
        {/* App Logo */}
        <div className="relative mb-8">
          {/* Outer glow rings */}
          <div className="absolute inset-0 -m-4 rounded-full bg-neon-blue/20 blur-xl animate-pulse" />
          <div className="absolute inset-0 -m-8 rounded-full bg-neon-purple/10 blur-2xl animate-pulse delay-300" />
          
          {/* Logo container */}
          <div className="relative w-32 h-32 rounded-3xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[3px] animate-pulse">
            <div className="w-full h-full rounded-3xl bg-background flex items-center justify-center">
              <div className="relative">
                {/* Animated sparkles */}
                <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-neon-green animate-bounce" />
                <Sparkles className="absolute -bottom-1 -left-2 w-4 h-4 text-neon-blue animate-bounce delay-200" />
                
                {/* Logo text */}
                <div className="text-4xl font-black bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                  YKS
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating particles */}
          <div className="absolute -top-4 left-0 w-2 h-2 bg-neon-blue rounded-full animate-bounce" />
          <div className="absolute top-0 -right-4 w-1.5 h-1.5 bg-neon-purple rounded-full animate-bounce delay-300" />
          <div className="absolute -bottom-2 left-4 w-1 h-1 bg-neon-green rounded-full animate-bounce delay-500" />
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight text-balance">
          Universite Yolculuguna
          <br />
          <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
            Hazir misin?
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-muted-foreground text-lg mb-12 max-w-xs leading-relaxed text-pretty">
          Dogru tercihler, guclu hedefler, net bir gelecek.
        </p>

        {/* Stats preview */}
        <div className="flex items-center gap-6 mb-12">
          <div className="text-center">
            <div className="text-2xl font-bold text-neon-blue">200+</div>
            <div className="text-xs text-muted-foreground">Universite</div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-neon-green">5000+</div>
            <div className="text-xs text-muted-foreground">Bolum</div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-neon-purple">50K+</div>
            <div className="text-xs text-muted-foreground">Ogrenci</div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4 w-full max-w-xs">
          {/* Primary button */}
          <Link
            href="/onboarding"
            className="relative group w-full py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-background font-bold text-lg text-center overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
            
            <span className="relative z-10">Basla</span>
          </Link>

          {/* Secondary button */}
          <Link
            href="/login"
            className="relative w-full py-4 rounded-full border-2 border-neon-purple/50 text-foreground font-bold text-lg text-center transition-all duration-300 hover:border-neon-purple hover:bg-neon-purple/10 active:scale-95"
          >
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Giris Yap
            </span>
          </Link>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted-foreground/50 text-sm">
        <div className="w-1 h-1 rounded-full bg-neon-blue animate-pulse" />
        <span>YKS Takip 2025</span>
        <div className="w-1 h-1 rounded-full bg-neon-purple animate-pulse delay-300" />
      </div>
    </div>
  )
}
