"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Target, Bot, Trophy, ChevronRight, Compass, Brain, TrendingUp, Sparkles, Zap, Star } from "lucide-react"

interface OnboardingSlide {
  id: number
  icon: React.ReactNode
  title: string
  subtitle: string
  color: string
  bgGradient: string
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    icon: <CompassIllustration />,
    title: "Hedefini Belirle",
    subtitle: "Sana en uygun bolumleri ve universiteleri kesfet.",
    color: "neon-blue",
    bgGradient: "from-neon-blue/20 via-transparent to-transparent"
  },
  {
    id: 2,
    icon: <RobotIllustration />,
    title: "Akilli Tercih Robotu",
    subtitle: "Puanina ve tercihlerine gore sana ozel oneriler.",
    color: "neon-green",
    bgGradient: "from-neon-green/20 via-transparent to-transparent"
  },
  {
    id: 3,
    icon: <TrophyIllustration />,
    title: "Ilerlemeni Takip Et",
    subtitle: "Hedeflerini koy, calis, ilerlemeni anlik gor.",
    color: "neon-purple",
    bgGradient: "from-neon-purple/20 via-transparent to-transparent"
  }
]

function CompassIllustration() {
  return (
    <div className="relative w-48 h-48">
      {/* Outer glow */}
      <div className="absolute inset-0 bg-neon-blue/20 rounded-full blur-2xl animate-pulse" />
      
      {/* Compass base */}
      <div className="absolute inset-4 rounded-full border-4 border-neon-blue/30 bg-card/50 backdrop-blur-sm" />
      
      {/* Compass ring */}
      <div className="absolute inset-8 rounded-full border-2 border-neon-blue/50">
        {/* Direction markers */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-1 h-3 bg-neon-blue rounded-full" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-1 h-3 bg-neon-blue/50 rounded-full" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-3 h-1 bg-neon-blue/50 rounded-full" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-3 h-1 bg-neon-blue/50 rounded-full" />
      </div>
      
      {/* Center point */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Needle */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[40px] border-b-neon-blue animate-pulse" />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[30px] border-t-neon-purple/50" />
          
          {/* Center dot */}
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple shadow-lg shadow-neon-blue/50" />
        </div>
      </div>
      
      {/* Floating elements */}
      <Target className="absolute top-2 right-4 w-6 h-6 text-neon-blue/60 animate-bounce" />
      <Compass className="absolute bottom-4 left-2 w-5 h-5 text-neon-green/60 animate-bounce delay-300" />
    </div>
  )
}

function RobotIllustration() {
  return (
    <div className="relative w-48 h-48">
      {/* Outer glow */}
      <div className="absolute inset-0 bg-neon-green/20 rounded-full blur-2xl animate-pulse" />
      
      {/* Robot head */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-28 h-24 rounded-2xl bg-gradient-to-b from-card to-secondary border-2 border-neon-green/30">
        {/* Antenna */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-1 h-6 bg-neon-green/50">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-neon-green animate-pulse shadow-lg shadow-neon-green" />
        </div>
        
        {/* Eyes */}
        <div className="absolute top-6 left-4 w-6 h-6 rounded-full bg-neon-green/20 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse shadow-lg shadow-neon-green" />
        </div>
        <div className="absolute top-6 right-4 w-6 h-6 rounded-full bg-neon-green/20 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse shadow-lg shadow-neon-green" />
        </div>
        
        {/* Mouth */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-2 rounded-full bg-neon-green/30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-green/50 to-transparent animate-pulse" />
        </div>
      </div>
      
      {/* Robot body */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-20 h-16 rounded-xl bg-gradient-to-b from-secondary to-card border-2 border-neon-green/20">
        {/* Chest display */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-6 rounded bg-neon-green/10 border border-neon-green/30">
          <div className="flex items-center justify-center h-full gap-1">
            <div className="w-1 h-3 bg-neon-green/50 rounded-full animate-pulse" />
            <div className="w-1 h-4 bg-neon-green rounded-full animate-pulse delay-100" />
            <div className="w-1 h-2 bg-neon-green/50 rounded-full animate-pulse delay-200" />
          </div>
        </div>
      </div>
      
      {/* Floating elements */}
      <Brain className="absolute top-4 right-2 w-6 h-6 text-neon-green/60 animate-bounce" />
      <Zap className="absolute bottom-8 left-2 w-5 h-5 text-neon-blue/60 animate-bounce delay-300" />
      <Sparkles className="absolute top-12 left-4 w-4 h-4 text-neon-purple/60 animate-bounce delay-500" />
    </div>
  )
}

function TrophyIllustration() {
  return (
    <div className="relative w-48 h-48">
      {/* Outer glow */}
      <div className="absolute inset-0 bg-neon-purple/20 rounded-full blur-2xl animate-pulse" />
      
      {/* Progress bar turning into trophy */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        {/* Trophy cup */}
        <div className="relative w-20 h-16 rounded-t-full bg-gradient-to-b from-amber-400 to-amber-600 border-2 border-amber-300">
          {/* Shine */}
          <div className="absolute top-2 left-2 w-3 h-6 rounded-full bg-white/30" />
          
          {/* Star */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Star className="w-8 h-8 text-amber-200 fill-amber-200" />
          </div>
        </div>
        
        {/* Trophy handles */}
        <div className="absolute top-2 -left-3 w-4 h-8 border-4 border-amber-500 rounded-l-full border-r-0" />
        <div className="absolute top-2 -right-3 w-4 h-8 border-4 border-amber-500 rounded-r-full border-l-0" />
        
        {/* Trophy stem */}
        <div className="w-6 h-4 mx-auto bg-gradient-to-b from-amber-500 to-amber-600" />
        
        {/* Trophy base */}
        <div className="w-14 h-3 mx-auto bg-gradient-to-b from-amber-600 to-amber-700 rounded-b-lg" />
        <div className="w-16 h-2 mx-auto bg-amber-800 rounded-b-lg" />
      </div>
      
      {/* Progress bar below */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-2 bg-secondary rounded-full overflow-hidden">
        <div className="h-full w-3/4 bg-gradient-to-r from-neon-blue via-neon-green to-neon-purple rounded-full animate-pulse" />
      </div>
      
      {/* Floating elements */}
      <TrendingUp className="absolute top-8 right-4 w-6 h-6 text-neon-purple/60 animate-bounce" />
      <Trophy className="absolute top-12 left-4 w-5 h-5 text-amber-400/60 animate-bounce delay-300" />
      
      {/* Sparkles around trophy */}
      <div className="absolute top-16 left-8 w-2 h-2 bg-neon-purple rounded-full animate-ping" />
      <div className="absolute top-20 right-8 w-1.5 h-1.5 bg-neon-blue rounded-full animate-ping delay-300" />
      <div className="absolute top-24 left-12 w-1 h-1 bg-neon-green rounded-full animate-ping delay-500" />
    </div>
  )
}

export default function OnboardingPage() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setDirection('next')
      setCurrentSlide(prev => prev + 1)
    } else {
      router.push('/register')
    }
  }

  const handleSkip = () => {
    router.push('/register')
  }

  const slide = slides[currentSlide]

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background gradient based on current slide */}
      <div className={`absolute inset-0 bg-gradient-to-br ${slide.bgGradient}`} />
      
      {/* Skip button */}
      <div className="relative z-10 flex justify-end p-6">
        <button
          type="button"
          onClick={handleSkip}
          className="text-muted-foreground text-sm hover:text-foreground transition-colors"
        >
          Atla
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 relative z-10 flex flex-col items-center justify-center px-6">
        {/* Illustration */}
        <div className="mb-12 transition-all duration-500">
          {slide.icon}
        </div>

        {/* Text content */}
        <div className="text-center max-w-sm">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            {slide.title}
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {slide.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom section */}
      <div className="relative z-10 p-6 pb-12">
        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {slides.map((s, index) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setDirection(index > currentSlide ? 'next' : 'prev')
                setCurrentSlide(index)
              }}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? `w-8 h-2 bg-${slide.color}`
                  : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              style={{
                backgroundColor: index === currentSlide 
                  ? slide.color === 'neon-blue' ? 'oklch(0.7 0.2 250)' 
                  : slide.color === 'neon-green' ? 'oklch(0.75 0.22 145)'
                  : 'oklch(0.7 0.2 300)'
                  : undefined
              }}
            />
          ))}
        </div>

        {/* Action button */}
        <button
          type="button"
          onClick={handleNext}
          className="relative group w-full py-4 rounded-full font-bold text-lg text-center overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-95"
          style={{
            background: slide.color === 'neon-blue' 
              ? 'linear-gradient(to right, oklch(0.7 0.2 250), oklch(0.7 0.2 300))'
              : slide.color === 'neon-green'
              ? 'linear-gradient(to right, oklch(0.75 0.22 145), oklch(0.7 0.2 200))'
              : 'linear-gradient(to right, oklch(0.7 0.2 300), oklch(0.7 0.2 340))'
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          
          <span className="relative z-10 flex items-center justify-center gap-2 text-background">
            {currentSlide === slides.length - 1 ? (
              <>Hemen Basla</>
            ) : (
              <>
                Devam Et
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  )
}
