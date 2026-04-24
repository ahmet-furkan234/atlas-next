"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Plus, 
  Check, 
  Calendar,
  Flame,
  Timer,
  BookOpen,
  Target,
  Search,
  Brain,
  Trophy,
  Sparkles,
  ChevronRight,
  Trash2
} from "lucide-react"

interface SubStep {
  id: string
  title: string
  completed: boolean
}

interface Goal {
  id: string
  title: string
  category: "study" | "analysis" | "planning" | "review" | "practice"
  completed: boolean
  subSteps?: SubStep[]
  icon: React.ElementType
}

const categoryColors = {
  study: { bg: "bg-neon-blue/20", text: "text-neon-blue", border: "border-neon-blue/30" },
  analysis: { bg: "bg-neon-purple/20", text: "text-neon-purple", border: "border-neon-purple/30" },
  planning: { bg: "bg-neon-green/20", text: "text-neon-green", border: "border-neon-green/30" },
  review: { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
  practice: { bg: "bg-neon-pink/20", text: "text-neon-pink", border: "border-neon-pink/30" }
}

const categoryLabels = {
  study: "Calisma",
  analysis: "Analiz",
  planning: "Planlama",
  review: "Tekrar",
  practice: "Pratik"
}

const initialGoals: Goal[] = [
  {
    id: "1",
    title: "2 Pomodoro Calis",
    category: "study",
    completed: true,
    icon: Timer,
    subSteps: [
      { id: "1-1", title: "1. Pomodoro", completed: true },
      { id: "1-2", title: "2. Pomodoro", completed: true }
    ]
  },
  {
    id: "2",
    title: "Tercih Robotunu Guncelle",
    category: "planning",
    completed: true,
    icon: Target
  },
  {
    id: "3",
    title: "5 Bolum Incele",
    category: "analysis",
    completed: false,
    icon: Search,
    subSteps: [
      { id: "3-1", title: "Yazilim Muhendisligi", completed: true },
      { id: "3-2", title: "Bilgisayar Muhendisligi", completed: true },
      { id: "3-3", title: "Elektrik-Elektronik", completed: false },
      { id: "3-4", title: "Endustri Muhendisligi", completed: false },
      { id: "3-5", title: "Mekatronik", completed: false }
    ]
  },
  {
    id: "4",
    title: "Matematik Konu Tekrari",
    category: "review",
    completed: false,
    icon: BookOpen
  },
  {
    id: "5",
    title: "10 Soru Coz",
    category: "practice",
    completed: false,
    icon: Brain,
    subSteps: [
      { id: "5-1", title: "Matematik (5)", completed: false },
      { id: "5-2", title: "Fizik (5)", completed: false }
    ]
  }
]

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals)
  const [showAddModal, setShowAddModal] = useState(false)
  const [celebratingId, setCelebratingId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState("Bugun")
  
  const completedCount = goals.filter(g => g.completed).length
  const totalCount = goals.length
  const progressPercent = (completedCount / totalCount) * 100
  const streak = 3

  const toggleGoal = (goalId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const newCompleted = !goal.completed
        if (newCompleted) {
          setCelebratingId(goalId)
          setTimeout(() => setCelebratingId(null), 1500)
        }
        return {
          ...goal,
          completed: newCompleted,
          subSteps: goal.subSteps?.map(s => ({ ...s, completed: newCompleted }))
        }
      }
      return goal
    }))
  }

  const toggleSubStep = (goalId: string, subStepId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId && goal.subSteps) {
        const newSubSteps = goal.subSteps.map(s => 
          s.id === subStepId ? { ...s, completed: !s.completed } : s
        )
        const allCompleted = newSubSteps.every(s => s.completed)
        if (allCompleted && !goal.completed) {
          setCelebratingId(goalId)
          setTimeout(() => setCelebratingId(null), 1500)
        }
        return {
          ...goal,
          subSteps: newSubSteps,
          completed: allCompleted
        }
      }
      return goal
    }))
  }

  const deleteGoal = (goalId: string) => {
    setGoals(prev => prev.filter(g => g.id !== goalId))
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-xl bg-card hover:bg-secondary transition-colors">
              <ArrowLeft className="h-5 w-5 text-foreground" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-foreground">Gunluk Hedeflerim</h1>
              <p className="text-xs text-muted-foreground">Bugün hedeflerine bir adim daha yaklas</p>
            </div>
          </div>
          
          {/* Date Selector */}
          <button
            type="button"
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground"
          >
            <Calendar className="h-4 w-4 text-neon-blue" />
            {selectedDate}
          </button>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Streak Banner */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-yellow-500/20 border border-amber-500/30">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/30">
              <Flame className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <p className="text-foreground font-bold">{streak} Gunluk Seri!</p>
              <p className="text-xs text-amber-400">Harika gidiyorsun, devam et!</p>
            </div>
          </div>
          <div className="flex gap-1">
            {[...Array(streak)].map((_, i) => (
              <Flame key={i} className="h-4 w-4 text-amber-400" />
            ))}
          </div>
        </div>

        {/* Progress Summary */}
        <div className="p-5 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-neon-green" />
              <span className="text-foreground font-semibold">Bugunun Ilerlemesi</span>
            </div>
            <span className="text-neon-green font-bold text-lg">{completedCount}/{totalCount}</span>
          </div>
          
          {/* Progress Bar */}
          <div className="relative h-4 rounded-full bg-secondary overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neon-blue via-neon-green to-neon-green transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
            <div 
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neon-blue/50 via-neon-green/50 to-neon-green/50 blur-sm transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          
          <p className="text-xs text-muted-foreground mt-2 text-center">
            {completedCount === totalCount 
              ? "Tebrikler! Tum hedeflerini tamamladin!" 
              : `${totalCount - completedCount} hedef daha kaldi`
            }
          </p>
        </div>

        {/* Goals List */}
        <div className="space-y-3">
          {goals.map((goal) => {
            const colors = categoryColors[goal.category]
            const isCelebrating = celebratingId === goal.id
            const subStepsCompleted = goal.subSteps?.filter(s => s.completed).length || 0
            const subStepsTotal = goal.subSteps?.length || 0
            
            return (
              <div
                key={goal.id}
                className={`
                  relative p-4 rounded-2xl bg-card/60 backdrop-blur-sm border transition-all duration-300
                  ${goal.completed 
                    ? "border-neon-green/40 shadow-[0_0_20px_rgba(132,204,22,0.15)]" 
                    : "border-border/50 hover:border-neon-blue/30"
                  }
                  ${isCelebrating ? "scale-[1.02]" : ""}
                `}
              >
                {/* Celebration Effect */}
                {isCelebrating && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                    {[...Array(12)].map((_, i) => (
                      <Sparkles
                        key={i}
                        className="absolute text-neon-green animate-ping"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 0.5}s`,
                          width: `${12 + Math.random() * 8}px`,
                          height: `${12 + Math.random() * 8}px`
                        }}
                      />
                    ))}
                  </div>
                )}
                
                <div className="flex items-start gap-3">
                  {/* Checkbox */}
                  <button
                    type="button"
                    onClick={() => toggleGoal(goal.id)}
                    className={`
                      flex-shrink-0 w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-300
                      ${goal.completed 
                        ? "bg-neon-green border-neon-green shadow-[0_0_12px_rgba(132,204,22,0.5)]" 
                        : "border-muted-foreground/50 hover:border-neon-blue"
                      }
                    `}
                  >
                    {goal.completed && <Check className="h-4 w-4 text-background" strokeWidth={3} />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <goal.icon className={`h-4 w-4 ${goal.completed ? "text-neon-green" : colors.text}`} />
                        <h3 className={`font-semibold ${goal.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
                          {goal.title}
                        </h3>
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => deleteGoal(goal.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    
                    {/* Category Tag */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text} ${colors.border} border`}>
                        {categoryLabels[goal.category]}
                      </span>
                      
                      {goal.subSteps && (
                        <span className="text-xs text-muted-foreground">
                          {subStepsCompleted}/{subStepsTotal} tamamlandi
                        </span>
                      )}
                    </div>
                    
                    {/* Sub-steps Progress */}
                    {goal.subSteps && !goal.completed && (
                      <div className="mt-3 space-y-2">
                        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${colors.bg.replace('/20', '')}`}
                            style={{ width: `${(subStepsCompleted / subStepsTotal) * 100}%` }}
                          />
                        </div>
                        
                        <div className="space-y-1.5">
                          {goal.subSteps.map((subStep) => (
                            <button
                              key={subStep.id}
                              type="button"
                              onClick={() => toggleSubStep(goal.id, subStep.id)}
                              className="flex items-center gap-2 w-full text-left group/sub"
                            >
                              <div className={`
                                w-4 h-4 rounded border flex items-center justify-center transition-all
                                ${subStep.completed 
                                  ? `${colors.bg} ${colors.border}` 
                                  : "border-muted-foreground/30 group-hover/sub:border-muted-foreground"
                                }
                              `}>
                                {subStep.completed && <Check className={`h-3 w-3 ${colors.text}`} strokeWidth={3} />}
                              </div>
                              <span className={`text-sm ${subStep.completed ? "text-muted-foreground line-through" : "text-foreground/80"}`}>
                                {subStep.title}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-2xl bg-card/50 border border-border/50 text-center">
            <p className="text-2xl font-bold text-neon-blue">{completedCount}</p>
            <p className="text-xs text-muted-foreground">Tamamlanan</p>
          </div>
          <div className="p-3 rounded-2xl bg-card/50 border border-border/50 text-center">
            <p className="text-2xl font-bold text-neon-purple">{totalCount - completedCount}</p>
            <p className="text-xs text-muted-foreground">Kalan</p>
          </div>
          <div className="p-3 rounded-2xl bg-card/50 border border-border/50 text-center">
            <p className="text-2xl font-bold text-neon-green">{Math.round(progressPercent)}%</p>
            <p className="text-xs text-muted-foreground">Ilerleme</p>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-4 flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-background font-semibold shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50 transition-all active:scale-95"
      >
        <Plus className="h-5 w-5" />
        <span>Yeni Hedef</span>
      </button>

      {/* Add Goal Modal */}
      {showAddModal && (
        <AddGoalModal 
          onClose={() => setShowAddModal(false)}
          onAdd={(goal) => {
            setGoals(prev => [...prev, goal])
            setShowAddModal(false)
          }}
        />
      )}
    </div>
  )
}

function AddGoalModal({ 
  onClose, 
  onAdd 
}: { 
  onClose: () => void
  onAdd: (goal: Goal) => void 
}) {
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState<Goal["category"]>("study")
  
  const icons: Record<Goal["category"], React.ElementType> = {
    study: Timer,
    analysis: Search,
    planning: Target,
    review: BookOpen,
    practice: Brain
  }

  const handleSubmit = () => {
    if (!title.trim()) return
    onAdd({
      id: Date.now().toString(),
      title: title.trim(),
      category,
      completed: false,
      icon: icons[category]
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-card rounded-t-3xl border-t border-border/50 p-6 pb-10 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full mx-auto mb-6" />
        
        <h2 className="text-xl font-bold text-foreground mb-6">Yeni Hedef Ekle</h2>
        
        {/* Title Input */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Hedef Basligi
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ornegin: 3 Pomodoro Calis"
            className="w-full px-4 py-3 rounded-2xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue"
          />
        </div>
        
        {/* Category Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Kategori
          </label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(categoryColors) as Goal["category"][]).map((cat) => {
              const colors = categoryColors[cat]
              const isSelected = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium border transition-all
                    ${isSelected 
                      ? `${colors.bg} ${colors.text} ${colors.border} shadow-lg` 
                      : "bg-secondary border-border text-muted-foreground hover:text-foreground"
                    }
                  `}
                >
                  {categoryLabels[cat]}
                </button>
              )
            })}
          </div>
        </div>
        
        {/* Submit Button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!title.trim()}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-neon-blue to-neon-purple text-background font-bold text-lg shadow-lg shadow-neon-blue/30 disabled:opacity-50 disabled:shadow-none transition-all active:scale-[0.98]"
        >
          Hedef Ekle
        </button>
      </div>
    </div>
  )
}
