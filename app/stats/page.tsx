"use client"

import React, { useState } from "react"
import { 
  ArrowLeft, 
  Flame, 
  Clock, 
  Target, 
  Calendar,
  TrendingUp,
  Award,
  Zap,
  BookOpen,
  Trophy,
  Star,
  Medal
} from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"

// Circular progress component
function CircularProgress({ 
  percentage, 
  size = 180, 
  strokeWidth = 12,
  color = "blue"
}: { 
  percentage: number
  size?: number
  strokeWidth?: number
  color?: "blue" | "green" | "purple" | "pink"
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (percentage / 100) * circumference
  
  const colors = {
    blue: { stroke: "#3b82f6", glow: "0 0 20px rgba(59, 130, 246, 0.5)" },
    green: { stroke: "#22c55e", glow: "0 0 20px rgba(34, 197, 94, 0.5)" },
    purple: { stroke: "#a855f7", glow: "0 0 20px rgba(168, 85, 247, 0.5)" },
    pink: { stroke: "#ec4899", glow: "0 0 20px rgba(236, 72, 153, 0.5)" }
  }
  
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-secondary"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors[color].stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ 
            filter: colors[color].glow,
            transition: "stroke-dashoffset 1s ease-out"
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-foreground">{percentage}%</span>
        <span className="text-xs text-muted-foreground mt-1">Tamamlandi</span>
      </div>
    </div>
  )
}

// Mini line chart component
function MiniLineChart({ data, color }: { data: number[], color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const height = 100
  const width = 280
  const padding = 10
  
  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - padding * 2)
    const y = height - padding - ((value - min) / range) * (height - padding * 2)
    return { x, y, value }
  })
  
  const pathD = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ')
  
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`
  
  return (
    <svg width={width} height={height} className="w-full">
      <defs>
        <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Area fill */}
      <path d={areaD} fill={`url(#gradient-${color})`} />
      {/* Line */}
      <path 
        d={pathD} 
        fill="none" 
        stroke={color} 
        strokeWidth="3" 
        strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
      {/* Data points */}
      {points.map((point, index) => (
        <g key={index}>
          <circle
            cx={point.x}
            cy={point.y}
            r="5"
            fill={color}
            style={{ filter: `drop-shadow(0 0 4px ${color})` }}
          />
          <circle
            cx={point.x}
            cy={point.y}
            r="2"
            fill="white"
          />
        </g>
      ))}
    </svg>
  )
}

// Bar chart component
function BarChart({ data, labels }: { data: number[], labels: string[] }) {
  const max = Math.max(...data)
  const colors = ["#3b82f6", "#22c55e", "#a855f7", "#ec4899", "#f59e0b", "#06b6d4", "#ef4444"]
  
  return (
    <div className="flex items-end justify-between gap-2 h-32 px-2">
      {data.map((value, index) => {
        const height = (value / max) * 100
        const color = colors[index % colors.length]
        return (
          <div key={index} className="flex flex-col items-center gap-1 flex-1">
            <span className="text-xs text-muted-foreground">{value}</span>
            <div 
              className="w-full rounded-t-lg transition-all duration-500"
              style={{ 
                height: `${height}%`,
                backgroundColor: color,
                boxShadow: `0 0 10px ${color}40`,
                minHeight: 8
              }}
            />
            <span className="text-xs text-muted-foreground">{labels[index]}</span>
          </div>
        )
      })}
    </div>
  )
}

// Subject progress data
const subjectProgress = [
  { name: "Matematik", progress: 70, color: "#3b82f6", icon: "📐" },
  { name: "Turkce", progress: 55, color: "#22c55e", icon: "📚" },
  { name: "Fizik", progress: 40, color: "#a855f7", icon: "⚡" },
  { name: "Kimya", progress: 30, color: "#ec4899", icon: "🧪" },
  { name: "Biyoloji", progress: 45, color: "#06b6d4", icon: "🧬" },
]

// Achievement badges
const achievements = [
  { id: 1, title: "Ilk 10 Pomodoro", icon: Zap, unlocked: true, color: "#f59e0b" },
  { id: 2, title: "3 Gun Ust Uste", icon: Flame, unlocked: true, color: "#ef4444" },
  { id: 3, title: "50 Saat Calisma", icon: Clock, unlocked: true, color: "#3b82f6" },
  { id: 4, title: "100 Hedef", icon: Target, unlocked: false, color: "#22c55e" },
  { id: 5, title: "Hafta Sampiyonu", icon: Trophy, unlocked: false, color: "#a855f7" },
  { id: 6, title: "Mükemmel Seri", icon: Star, unlocked: false, color: "#ec4899" },
]

// Weekly study data
const weeklyData = [45, 60, 30, 75, 90, 55, 80]
const weekLabels = ["Pzt", "Sal", "Car", "Per", "Cum", "Cmt", "Paz"]

// Pomodoro data per day
const pomodoroData = [3, 5, 2, 6, 7, 4, 5]

export default function ProgressPage() {
  const [activeTab, setActiveTab] = useState<"week" | "month">("week")
  
  const overallProgress = 62
  const streakDays = 5
  const todayPomodoros = 3
  const todayMinutes = 75
  const weekPomodoros = 12
  const completedGoals = 4
  const totalGoals = 6
  
  return (
    <main className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-xl bg-secondary/50 text-foreground">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-foreground">Ilerlemem</h1>
              <p className="text-xs text-muted-foreground">Ne kadar yol katettigini gor</p>
            </div>
          </div>
          
          {/* Time range toggle */}
          <div className="flex items-center gap-1 p-1 bg-secondary/50 rounded-full">
            <button
              type="button"
              onClick={() => setActiveTab("week")}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                activeTab === "week"
                  ? "bg-neon-blue text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  : "text-muted-foreground"
              }`}
            >
              Hafta
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("month")}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                activeTab === "month"
                  ? "bg-neon-blue text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  : "text-muted-foreground"
              }`}
            >
              Ay
            </button>
          </div>
        </div>
      </header>
      
      <div className="px-4 py-6 space-y-6">
        {/* Overall Progress */}
        <section className="flex flex-col items-center">
          <p className="text-sm text-muted-foreground mb-4">Genel Ilerleme</p>
          <CircularProgress percentage={overallProgress} color="blue" />
        </section>
        
        {/* Daily & Weekly Stats */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">Istatistikler</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {/* Today's study */}
            <div className="flex-shrink-0 p-4 rounded-2xl bg-card border border-border/50 min-w-[140px]"
              style={{ boxShadow: "0 0 15px rgba(59, 130, 246, 0.1)" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-xl bg-neon-blue/20">
                  <Clock className="h-4 w-4 text-neon-blue" />
                </div>
                <span className="text-xs text-muted-foreground">Bugun</span>
              </div>
              <p className="text-xl font-bold text-foreground">{todayPomodoros} Pomodoro</p>
              <p className="text-xs text-muted-foreground">{Math.floor(todayMinutes / 60)}s {todayMinutes % 60}dk</p>
            </div>
            
            {/* This week */}
            <div className="flex-shrink-0 p-4 rounded-2xl bg-card border border-border/50 min-w-[140px]"
              style={{ boxShadow: "0 0 15px rgba(34, 197, 94, 0.1)" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-xl bg-neon-green/20">
                  <Calendar className="h-4 w-4 text-neon-green" />
                </div>
                <span className="text-xs text-muted-foreground">Bu Hafta</span>
              </div>
              <p className="text-xl font-bold text-foreground">{weekPomodoros} Pomodoro</p>
              <p className="text-xs text-muted-foreground">5 saat 30dk</p>
            </div>
            
            {/* Completed goals */}
            <div className="flex-shrink-0 p-4 rounded-2xl bg-card border border-border/50 min-w-[140px]"
              style={{ boxShadow: "0 0 15px rgba(168, 85, 247, 0.1)" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-xl bg-neon-purple/20">
                  <Target className="h-4 w-4 text-neon-purple" />
                </div>
                <span className="text-xs text-muted-foreground">Hedefler</span>
              </div>
              <p className="text-xl font-bold text-foreground">{completedGoals}/{totalGoals}</p>
              <p className="text-xs text-muted-foreground">Tamamlandi</p>
            </div>
            
            {/* Trend */}
            <div className="flex-shrink-0 p-4 rounded-2xl bg-card border border-border/50 min-w-[140px]"
              style={{ boxShadow: "0 0 15px rgba(236, 72, 153, 0.1)" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-xl bg-neon-pink/20">
                  <TrendingUp className="h-4 w-4 text-neon-pink" />
                </div>
                <span className="text-xs text-muted-foreground">Trend</span>
              </div>
              <p className="text-xl font-bold text-foreground">+15%</p>
              <p className="text-xs text-muted-foreground">Gecen haftaya gore</p>
            </div>
          </div>
        </section>
        
        {/* Charts Section */}
        <section className="space-y-4">
          {/* Line Chart */}
          <div className="p-4 rounded-2xl bg-card border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground">Son 7 Gun Calisma Suresi</h3>
              <span className="text-xs text-neon-green">+12% artis</span>
            </div>
            <MiniLineChart data={weeklyData} color="#3b82f6" />
            <div className="flex justify-between mt-2 px-2">
              {weekLabels.map((label) => (
                <span key={label} className="text-xs text-muted-foreground">{label}</span>
              ))}
            </div>
          </div>
          
          {/* Bar Chart */}
          <div className="p-4 rounded-2xl bg-card border border-border/50">
            <h3 className="text-sm font-semibold text-foreground mb-4">Gunlere Gore Pomodoro Sayisi</h3>
            <BarChart data={pomodoroData} labels={weekLabels} />
          </div>
        </section>
        
        {/* Subject Progress */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">Ders Ilerlemesi</h2>
          <div className="space-y-3">
            {subjectProgress.map((subject) => (
              <div 
                key={subject.name}
                className="p-4 rounded-2xl bg-card border border-border/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{subject.icon}</span>
                    <span className="font-medium text-foreground">{subject.name}</span>
                  </div>
                  <span 
                    className="text-sm font-bold"
                    style={{ color: subject.color }}
                  >
                    {subject.progress}%
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${subject.progress}%`,
                      backgroundColor: subject.color,
                      boxShadow: `0 0 10px ${subject.color}60`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Streak & Achievements */}
        <section>
          {/* Streak Card */}
          <div 
            className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 mb-4"
            style={{ boxShadow: "0 0 20px rgba(249, 115, 22, 0.2)" }}
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-orange-500/20">
                <Flame className="h-8 w-8 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Calisma Serisi</p>
                <p className="text-2xl font-bold text-foreground">{streakDays} Gun</p>
              </div>
              <div className="ml-auto flex gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div 
                    key={i}
                    className={`w-3 h-3 rounded-full ${
                      i < streakDays 
                        ? "bg-orange-500 shadow-[0_0_6px_rgba(249,115,22,0.8)]" 
                        : "bg-secondary"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Achievements */}
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">Basarimlar</h2>
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  achievement.unlocked
                    ? "bg-card border-border/50"
                    : "bg-secondary/30 border-transparent opacity-50"
                }`}
                style={achievement.unlocked ? { 
                  boxShadow: `0 0 15px ${achievement.color}30`
                } : {}}
              >
                <div 
                  className={`mx-auto w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${
                    achievement.unlocked ? "" : "grayscale"
                  }`}
                  style={achievement.unlocked ? { 
                    backgroundColor: `${achievement.color}20`
                  } : { backgroundColor: "rgba(255,255,255,0.1)" }}
                >
                  <achievement.icon 
                    className="h-5 w-5" 
                    style={{ color: achievement.unlocked ? achievement.color : "#666" }}
                  />
                </div>
                <p className="text-xs font-medium text-foreground line-clamp-2">
                  {achievement.title}
                </p>
                {achievement.unlocked && (
                  <Medal className="h-3 w-3 mx-auto mt-1 text-amber-500" />
                )}
              </div>
            ))}
          </div>
        </section>
        
        {/* Motivation Quote */}
        <section>
          <div 
            className="p-5 rounded-2xl bg-gradient-to-br from-neon-purple/20 via-neon-blue/10 to-neon-pink/20 border border-neon-purple/30"
            style={{ boxShadow: "0 0 30px rgba(168, 85, 247, 0.15)" }}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-neon-purple/20">
                <BookOpen className="h-5 w-5 text-neon-purple" />
              </div>
              <div>
                <p className="text-foreground font-medium italic leading-relaxed">
                  "Disiplin, hedefe giden en kisa yoldur."
                </p>
                <p className="text-xs text-muted-foreground mt-2">- Gunun Sozu</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      
      <BottomNavigation />
    </main>
  )
}
