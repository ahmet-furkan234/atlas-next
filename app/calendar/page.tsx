"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Clock, 
  MapPin, 
  Bell,
  X,
  Edit3,
  Trash2,
  CalendarDays,
  Timer,
  FileText
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

type ExamType = "tyt" | "ayt"
type VenueType = "dershane" | "okul"

interface Exam {
  id: string
  title: string
  date: Date
  time: string
  type: ExamType
  venue?: VenueType
  notes?: string
  reminder: boolean
}

const examTypeColors: Record<ExamType, { bg: string; border: string; text: string; glow: string; label: string }> = {
  tyt: { 
    bg: "bg-neon-blue/20", 
    border: "border-neon-blue/50", 
    text: "text-neon-blue", 
    glow: "shadow-[0_0_15px_rgba(59,130,246,0.5)]",
    label: "TYT"
  },
  ayt: { 
    bg: "bg-neon-purple/20", 
    border: "border-neon-purple/50", 
    text: "text-neon-purple", 
    glow: "shadow-[0_0_15px_rgba(168,85,247,0.5)]",
    label: "AYT"
  },
}

const venueLabels: Record<VenueType, { label: string; icon: string }> = {
  dershane: { label: "Dershane", icon: "D" },
  okul: { label: "Okul", icon: "O" },
}

const initialExams: Exam[] = [
  {
    id: "1",
    title: "TYT Deneme Sinavi",
    date: new Date(2025, 0, 20),
    time: "10:00",
    type: "tyt",
    venue: "dershane",
    notes: "Konu tekrarini bitir",
    reminder: true
  },
  {
    id: "2",
    title: "AYT Matematik Denemesi",
    date: new Date(2025, 0, 22),
    time: "14:00",
    type: "ayt",
    venue: "dershane",
    reminder: true
  },
  {
    id: "3",
    title: "AYT Fen Bilimleri",
    date: new Date(2025, 1, 2),
    time: "14:00",
    type: "ayt",
    venue: "okul",
    reminder: true
  },
]

const turkishDays = ["Pzt", "Sal", "Car", "Per", "Cum", "Cmt", "Paz"]
const turkishMonths = [
  "Ocak", "Subat", "Mart", "Nisan", "Mayis", "Haziran",
  "Temmuz", "Agustos", "Eylul", "Ekim", "Kasim", "Aralik"
]

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay()
  return day === 0 ? 6 : day - 1
}

function getRemainingDays(date: Date): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const examDate = new Date(date)
  examDate.setHours(0, 0, 0, 0)
  const diff = examDate.getTime() - today.getTime()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

function formatRemainingTime(days: number): string {
  if (days === 0) return "Bugun"
  if (days === 1) return "Yarin"
  if (days < 0) return "Gecti"
  return `${days} gun kaldi`
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 18))
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2025, 0, 20))
  const [exams, setExams] = useState<Exam[]>(initialExams)
  const [filter, setFilter] = useState<ExamType | "all">("all")
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newExam, setNewExam] = useState<Partial<Exam>>({
    type: "tyt",
    reminder: true
  })

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const getExamsForDate = (day: number) => {
    return exams.filter(exam => {
      const examDate = new Date(exam.date)
      return examDate.getDate() === day && 
             examDate.getMonth() === month && 
             examDate.getFullYear() === year
    })
  }

  const filteredExams = exams
    .filter(exam => filter === "all" || exam.type === filter)
    .filter(exam => getRemainingDays(exam.date) >= 0)
    .sort((a, b) => a.date.getTime() - b.date.getTime())

  const handleAddExam = () => {
    if (newExam.title && newExam.date && newExam.time) {
      const exam: Exam = {
        id: Date.now().toString(),
        title: newExam.title,
        date: new Date(newExam.date),
        time: newExam.time,
        type: newExam.type || "deneme",
        location: newExam.location,
        notes: newExam.notes,
        reminder: newExam.reminder || false
      }
      setExams([...exams, exam])
      setShowAddModal(false)
      setNewExam({ type: "tyt", reminder: true })
    }
  }

  const handleDeleteExam = (id: string) => {
    setExams(exams.filter(e => e.id !== id))
    setSelectedExam(null)
  }

  const calendarDays = []
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="aspect-square" />)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const dayExams = getExamsForDate(day)
    const isSelected = selectedDate && 
                       selectedDate.getDate() === day && 
                       selectedDate.getMonth() === month && 
                       selectedDate.getFullYear() === year
    const isToday = day === 18 && month === 0 && year === 2025

    calendarDays.push(
      <button
        key={day}
        type="button"
        onClick={() => setSelectedDate(new Date(year, month, day))}
        className={`
          aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5
          border transition-all relative
          ${isSelected 
            ? "bg-neon-blue/30 border-neon-blue shadow-[0_0_20px_rgba(59,130,246,0.5)]" 
            : isToday
              ? "bg-card border-neon-green/50"
              : "bg-card/50 border-border/30 hover:border-border"
          }
        `}
      >
        <span className={`text-sm font-bold ${isSelected ? "text-neon-blue" : isToday ? "text-neon-green" : "text-foreground"}`}>
          {day}
        </span>
        {dayExams.length > 0 && (
          <div className="flex gap-0.5">
            {dayExams.slice(0, 3).map((exam, i) => (
              <div 
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${examTypeColors[exam.type].bg} ${examTypeColors[exam.type].border} border`}
              />
            ))}
          </div>
        )}
      </button>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Sinav Takvimi</h1>
            <p className="text-sm text-muted-foreground">Yaklasan sinavlarini kacirma</p>
          </div>
          <Link
            href="/notifications"
            className="p-2 rounded-xl bg-card border border-border/50"
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
          </Link>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
          {(["all", "tyt", "ayt"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilter(type)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all
                ${filter === type 
                  ? type === "all"
                    ? "bg-foreground text-background"
                    : `${examTypeColors[type as ExamType].bg} ${examTypeColors[type as ExamType].text} ${examTypeColors[type as ExamType].border} border`
                  : "bg-card border border-border/50 text-muted-foreground"
                }
              `}
            >
              {type === "all" ? "Hepsi" : examTypeColors[type as ExamType].label}
            </button>
          ))}
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* Calendar */}
        <div className="bg-card/50 backdrop-blur-sm rounded-3xl border border-border/50 p-4">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={prevMonth}
              className="p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <h2 className="text-lg font-bold text-foreground">
              {turkishMonths[month]} {year}
            </h2>
            <button
              type="button"
              onClick={nextMonth}
              className="p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {turkishDays.map(day => (
              <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-border/30">
            {Object.entries(examTypeColors).map(([type, colors]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${colors.bg} ${colors.border} border`} />
                <span className="text-xs text-muted-foreground">{colors.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Exams */}
        <div>
          <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <Timer className="h-5 w-5 text-neon-blue" />
            Yaklasan Sinavlar
          </h3>

          <div className="space-y-3">
            {filteredExams.length === 0 ? (
              <div className="bg-card/50 rounded-2xl border border-border/50 p-8 text-center">
                <CalendarDays className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Yaklasan sinav bulunmuyor</p>
              </div>
            ) : (
              filteredExams.map(exam => {
                const colors = examTypeColors[exam.type]
                const remainingDays = getRemainingDays(exam.date)
                const isUrgent = remainingDays <= 3

                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => setSelectedExam(exam)}
                    className={`
                      w-full text-left bg-card/50 backdrop-blur-sm rounded-2xl border p-4
                      transition-all hover:scale-[1.01] active:scale-[0.99]
                      ${colors.border}
                    `}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text} border ${colors.border}`}>
                            {colors.label}
                          </span>
                          {exam.venue && (
                            <span className="px-2 py-0.5 rounded-full text-xs bg-secondary/50 text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {venueLabels[exam.venue].label}
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-foreground mb-1">{exam.title}</h4>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="h-4 w-4" />
                            {exam.date.getDate()} {turkishMonths[exam.date.getMonth()]}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {exam.time}
                          </span>
                        </div>
                      </div>
                      <div className={`
                        px-3 py-1.5 rounded-xl text-sm font-bold
                        ${isUrgent 
                          ? "bg-red-500/20 text-red-400 border border-red-500/30" 
                          : `${colors.bg} ${colors.text}`
                        }
                      `}>
                        {formatRemainingTime(remainingDays)}
                      </div>
                    </div>
                    {exam.notes && (
                      <div className="mt-3 pt-3 border-t border-border/30 flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        {exam.notes}
                      </div>
                    )}
                  </button>
                )
              })
            )}
          </div>
        </div>
      </main>

      {/* FAB */}
      <button
        type="button"
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-4 z-30 flex items-center gap-2 px-5 py-3 rounded-full
                   bg-neon-green text-background font-bold shadow-lg
                   shadow-neon-green/30 hover:shadow-neon-green/50
                   transition-all active:scale-95"
      >
        <Plus className="h-5 w-5" />
        Sinav Ekle
      </button>

      {/* Exam Detail Modal */}
      {selectedExam && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedExam(null)}
          />
          <div className="relative w-full max-w-lg bg-card rounded-t-3xl border-t border-border/50 p-6 animate-in slide-in-from-bottom">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-border" />
            
            <button
              type="button"
              onClick={() => setSelectedExam(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-secondary/50"
            >
              <X className="h-5 w-5 text-muted-foreground" />
            </button>

            <div className="mt-4">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${examTypeColors[selectedExam.type].bg} ${examTypeColors[selectedExam.type].text} border ${examTypeColors[selectedExam.type].border}`}>
                  {examTypeColors[selectedExam.type].label}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-4">{selectedExam.title}</h3>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <CalendarDays className="h-5 w-5 text-neon-blue" />
                  <span>{selectedExam.date.getDate()} {turkishMonths[selectedExam.date.getMonth()]} {selectedExam.date.getFullYear()}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="h-5 w-5 text-neon-green" />
                  <span>{selectedExam.time}</span>
                </div>
                {selectedExam.venue && (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-neon-purple" />
                    <span>{venueLabels[selectedExam.venue].label}</span>
                  </div>
                )}
                {selectedExam.notes && (
                  <div className="flex items-start gap-3 text-muted-foreground">
                    <FileText className="h-5 w-5 text-amber-400 mt-0.5" />
                    <span>{selectedExam.notes}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/30 border border-border/50 mb-6">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-neon-blue" />
                  <span className="text-foreground font-medium">Hatirlatici</span>
                </div>
                <span className={`text-sm ${selectedExam.reminder ? "text-neon-green" : "text-muted-foreground"}`}>
                  {selectedExam.reminder ? "1 gun once" : "Kapali"}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl
                           bg-secondary/50 border border-border/50 text-foreground font-medium
                           transition-all hover:bg-secondary"
                >
                  <Edit3 className="h-5 w-5" />
                  Duzenle
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteExam(selectedExam.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl
                           bg-red-500/20 border border-red-500/30 text-red-400 font-medium
                           transition-all hover:bg-red-500/30"
                >
                  <Trash2 className="h-5 w-5" />
                  Sil
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Exam Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          <div className="relative w-full max-w-lg bg-card rounded-t-3xl border-t border-border/50 p-6 animate-in slide-in-from-bottom max-h-[85vh] overflow-y-auto">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-border" />
            
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-secondary/50"
            >
              <X className="h-5 w-5 text-muted-foreground" />
            </button>

            <h3 className="text-xl font-bold text-foreground mt-4 mb-6">Yeni Sinav Ekle</h3>

            <div className="space-y-4">
              {/* Exam Type */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Sinav Turu</label>
                <div className="flex gap-3">
                  {(["tyt", "ayt"] as ExamType[]).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setNewExam({ ...newExam, type })}
                      className={`
                        flex-1 py-3 rounded-2xl text-sm font-bold transition-all
                        ${newExam.type === type 
                          ? `${examTypeColors[type].bg} ${examTypeColors[type].text} ${examTypeColors[type].border} border ${examTypeColors[type].glow}`
                          : "bg-secondary/50 border border-border/50 text-muted-foreground"
                        }
                      `}
                    >
                      {examTypeColors[type].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Venue */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Sinav Yeri</label>
                <div className="flex gap-3">
                  {(["dershane", "okul"] as VenueType[]).map(venue => (
                    <button
                      key={venue}
                      type="button"
                      onClick={() => setNewExam({ ...newExam, venue: newExam.venue === venue ? undefined : venue })}
                      className={`
                        flex-1 py-3 rounded-2xl text-sm font-medium transition-all flex items-center justify-center gap-2
                        ${newExam.venue === venue
                          ? "bg-neon-green/20 border border-neon-green/50 text-neon-green shadow-[0_0_12px_rgba(34,197,94,0.3)]"
                          : "bg-secondary/50 border border-border/50 text-muted-foreground hover:border-border"
                        }
                      `}
                    >
                      <MapPin className="h-4 w-4" />
                      {venueLabels[venue].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Sinav Adi</label>
                <input
                  type="text"
                  placeholder="ornek: TYT Deneme Sinavi"
                  value={newExam.title || ""}
                  onChange={(e) => setNewExam({ ...newExam, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-input border border-border/50 text-foreground
                           placeholder:text-muted-foreground focus:outline-none focus:border-neon-blue
                           focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
                />
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Tarih</label>
                  <input
                    type="date"
                    value={newExam.date ? new Date(newExam.date).toISOString().split('T')[0] : ""}
                    onChange={(e) => setNewExam({ ...newExam, date: new Date(e.target.value) })}
                    className="w-full px-4 py-3 rounded-2xl bg-input border border-border/50 text-foreground
                             focus:outline-none focus:border-neon-blue transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Saat</label>
                  <input
                    type="time"
                    value={newExam.time || ""}
                    onChange={(e) => setNewExam({ ...newExam, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-input border border-border/50 text-foreground
                             focus:outline-none focus:border-neon-blue transition-all"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Notlar (Opsiyonel)</label>
                <textarea
                  placeholder="Sinav icin notlar..."
                  value={newExam.notes || ""}
                  onChange={(e) => setNewExam({ ...newExam, notes: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-3 rounded-2xl bg-input border border-border/50 text-foreground
                           placeholder:text-muted-foreground focus:outline-none focus:border-neon-blue
                           transition-all resize-none"
                />
              </div>

              {/* Reminder Toggle */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/30 border border-border/50">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-neon-blue" />
                  <span className="text-foreground font-medium">1 gun once hatırlat</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNewExam({ ...newExam, reminder: !newExam.reminder })}
                  className={`
                    w-12 h-7 rounded-full transition-all relative
                    ${newExam.reminder 
                      ? "bg-neon-green shadow-[0_0_15px_rgba(34,197,94,0.5)]" 
                      : "bg-secondary"
                    }
                  `}
                >
                  <div className={`
                    absolute top-1 w-5 h-5 rounded-full bg-white transition-all
                    ${newExam.reminder ? "left-6" : "left-1"}
                  `} />
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleAddExam}
                disabled={!newExam.title || !newExam.date || !newExam.time}
                className="w-full py-4 rounded-2xl bg-neon-blue text-background font-bold text-lg
                         shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all active:scale-[0.98]"
              >
                Sinavi Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />
    </div>
  )
}
