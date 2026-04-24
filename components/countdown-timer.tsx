"use client"

import { useEffect, useState } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function CountdownTimer() {
  // YKS 2025 TYT exam date - June 14, 2025
  const examDate = new Date("2025-06-14T10:00:00+03:00")

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date()
    const difference = examDate.getTime() - now.getTime()

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  }

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="flex items-center gap-1">
          <span className="text-neon-blue text-sm font-medium uppercase tracking-widest">YKS 2025</span>
          <span className="text-muted-foreground text-sm">{"'"}e Kalan Süre</span>
        </div>
        <div className="flex items-center justify-center gap-3">
          {[0, 0, 0, 0].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bg-secondary/50 rounded-3xl px-4 py-3 min-w-[70px] flex items-center justify-center">
                <span className="text-4xl font-bold text-foreground tabular-nums">--</span>
              </div>
              <span className="text-muted-foreground mt-2 text-xs uppercase tracking-wide">
                {["Gün", "Saat", "Dakika", "Saniye"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const timeUnits = [
    { value: timeLeft.days, label: "Gün" },
    { value: timeLeft.hours, label: "Saat" },
    { value: timeLeft.minutes, label: "Dakika" },
    { value: timeLeft.seconds, label: "Saniye" },
  ]

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <div className="flex items-center gap-1">
        <span className="text-neon-blue text-sm font-medium uppercase tracking-widest">YKS 2025</span>
        <span className="text-muted-foreground text-sm">{"'"}e Kalan Süre</span>
      </div>
      <div className="flex items-center justify-center gap-3">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="flex flex-col items-center">
            <div 
              className={`rounded-3xl px-4 py-3 min-w-[70px] flex items-center justify-center relative overflow-hidden ${
                index === 0 ? "bg-neon-blue/20 ring-2 ring-neon-blue/40" :
                index === 1 ? "bg-neon-green/15 ring-2 ring-neon-green/30" :
                index === 2 ? "bg-neon-purple/15 ring-2 ring-neon-purple/30" :
                "bg-neon-pink/15 ring-2 ring-neon-pink/30"
              }`}
            >
              <span 
                className={`text-4xl font-bold tabular-nums ${
                  index === 0 ? "text-neon-blue" :
                  index === 1 ? "text-neon-green" :
                  index === 2 ? "text-neon-purple" :
                  "text-neon-pink"
                }`}
              >
                {String(unit.value).padStart(2, "0")}
              </span>
            </div>
            <span className="text-muted-foreground mt-2 text-xs uppercase tracking-wide">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-muted-foreground text-xs mt-2">
        14 Haziran 2025 - TYT Sınavı
      </p>
    </div>
  )
}
