"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Plus, 
  Book, 
  FileText, 
  Play, 
  Link2, 
  ClipboardList,
  Check,
  ChevronRight,
  X,
  Flame,
  Star,
  Sparkles
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

type ResourceType = "book" | "pdf" | "video" | "test" | "platform"
type Subject = "matematik" | "turkce" | "fizik" | "kimya" | "biyoloji" | "tarih" | "cografya" | "all"

interface Resource {
  id: string
  title: string
  type: ResourceType
  subject: Subject
  progress: number
  completed: boolean
  thumbnail?: string
  author?: string
  addedDate: string
  notes?: string
}

const typeConfig: Record<ResourceType, { label: string; icon: React.ElementType; color: string }> = {
  book: { label: "Kitap", icon: Book, color: "blue" },
  pdf: { label: "PDF", icon: FileText, color: "green" },
  video: { label: "Video", icon: Play, color: "purple" },
  test: { label: "Deneme", icon: ClipboardList, color: "amber" },
  platform: { label: "Platform", icon: Link2, color: "pink" }
}

const subjectConfig: Record<Subject, { label: string; color: string }> = {
  all: { label: "Tümü", color: "gray" },
  matematik: { label: "Matematik", color: "blue" },
  turkce: { label: "Türkçe", color: "green" },
  fizik: { label: "Fizik", color: "purple" },
  kimya: { label: "Kimya", color: "pink" },
  biyoloji: { label: "Biyoloji", color: "cyan" },
  tarih: { label: "Tarih", color: "amber" },
  cografya: { label: "Coğrafya", color: "orange" }
}

const colorClasses: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  blue: { bg: "bg-neon-blue/10", border: "border-neon-blue/30", text: "text-neon-blue", glow: "shadow-neon-blue/20" },
  green: { bg: "bg-neon-green/10", border: "border-neon-green/30", text: "text-neon-green", glow: "shadow-neon-green/20" },
  purple: { bg: "bg-neon-purple/10", border: "border-neon-purple/30", text: "text-neon-purple", glow: "shadow-neon-purple/20" },
  pink: { bg: "bg-neon-pink/10", border: "border-neon-pink/30", text: "text-neon-pink", glow: "shadow-neon-pink/20" },
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400", glow: "shadow-amber-500/20" },
  cyan: { bg: "bg-cyan-500/10", border: "border-cyan-500/30", text: "text-cyan-400", glow: "shadow-cyan-500/20" },
  orange: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", glow: "shadow-orange-500/20" },
  gray: { bg: "bg-muted/50", border: "border-border", text: "text-muted-foreground", glow: "" }
}

const initialResources: Resource[] = [
  { id: "1", title: "3D Geometri Soru Bankası", type: "book", subject: "matematik", progress: 65, completed: false, author: "Karekök Yay.", addedDate: "2025-01-10" },
  { id: "2", title: "TYT Türkçe Konu Anlatımı", type: "pdf", subject: "turkce", progress: 100, completed: true, addedDate: "2025-01-05" },
  { id: "3", title: "Fizik Optik Dersleri", type: "video", subject: "fizik", progress: 40, completed: false, author: "Tonguç Akademi", addedDate: "2025-01-12" },
  { id: "4", title: "AYT Kimya Deneme Seti", type: "test", subject: "kimya", progress: 30, completed: false, author: "ÖSYM Tarzı", addedDate: "2025-01-08" },
  { id: "5", title: "Khan Academy Matematik", type: "platform", subject: "matematik", progress: 55, completed: false, addedDate: "2025-01-01" },
  { id: "6", title: "Biyoloji Hücre Notları", type: "pdf", subject: "biyoloji", progress: 100, completed: true, addedDate: "2024-12-28" },
  { id: "7", title: "Tarih Kronoloji Kitabı", type: "book", subject: "tarih", progress: 20, completed: false, author: "Limit Yay.", addedDate: "2025-01-14" },
  { id: "8", title: "Coğrafya Harita Videoları", type: "video", subject: "cografya", progress: 80, completed: false, author: "YouTube", addedDate: "2025-01-11" }
]

const typeFilters: ResourceType[] = ["book", "pdf", "video", "test", "platform"]

const Loading = () => null

export default function ResourcesPage() {
  const searchParams = useSearchParams()
  const [resources, setResources] = useState<Resource[]>(initialResources)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState<ResourceType | "all">("all")
  const [selectedSubject, setSelectedSubject] = useState<Subject>("all")
  const [showFilters, setShowFilters] = useState(false)
  const [showCompleted, setShowCompleted] = useState<"all" | "completed" | "inProgress">("all")
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newResource, setNewResource] = useState({ title: "", type: "book" as ResourceType, subject: "matematik" as Subject })

  const filteredResources = resources.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "all" || r.type === selectedType
    const matchesSubject = selectedSubject === "all" || r.subject === selectedSubject
    const matchesStatus = showCompleted === "all" || 
      (showCompleted === "completed" && r.completed) || 
      (showCompleted === "inProgress" && !r.completed)
    return matchesSearch && matchesType && matchesSubject && matchesStatus
  })

  const completedCount = resources.filter(r => r.completed).length
  const streak = 3

  const updateProgress = (id: string, progress: number) => {
    setResources(prev => prev.map(r => 
      r.id === id ? { ...r, progress, completed: progress >= 100 } : r
    ))
    if (selectedResource?.id === id) {
      setSelectedResource(prev => prev ? { ...prev, progress, completed: progress >= 100 } : null)
    }
  }

  const markComplete = (id: string) => {
    setResources(prev => prev.map(r => 
      r.id === id ? { ...r, progress: 100, completed: true } : r
    ))
    setSelectedResource(null)
  }

  const addResource = () => {
    if (!newResource.title.trim()) return
    const resource: Resource = {
      id: Date.now().toString(),
      title: newResource.title,
      type: newResource.type,
      subject: newResource.subject,
      progress: 0,
      completed: false,
      addedDate: new Date().toISOString().split("T")[0]
    }
    setResources(prev => [resource, ...prev])
    setNewResource({ title: "", type: "book", subject: "matematik" })
    setShowAddModal(false)
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-1">
            <Link href="/" className="p-2 -ml-2 rounded-xl hover:bg-secondary/50 transition-colors">
              <ArrowLeft className="h-5 w-5 text-foreground" />
            </Link>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-xl transition-colors ${showFilters ? "bg-neon-purple/20 text-neon-purple" : "hover:bg-secondary/50"}`}
            >
              <Filter className="h-5 w-5" />
            </button>
          </div>
          <h1 className="text-2xl font-bold text-foreground">Kaynaklarım</h1>
          <p className="text-muted-foreground text-sm">Doğru kaynak, doğru ilerleme</p>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Kaynaklarda ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-secondary/50 border border-border/50 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-blue/50 focus:ring-2 focus:ring-neon-blue/20 transition-all"
            />
          </div>
        </div>

        {/* Type Filter Chips */}
        <div className="px-4 pb-3 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSelectedType("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedType === "all"
                  ? "bg-foreground text-background"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
              }`}
            >
              Tümü
            </button>
            {typeFilters.map(type => {
              const config = typeConfig[type]
              const colors = colorClasses[config.color]
              const isActive = selectedType === type
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? `${colors.bg} ${colors.text} border ${colors.border}`
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  <config.icon className="h-4 w-4" />
                  {config.label}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="px-4 py-4 bg-card/50 border-b border-border/50">
          <h4 className="text-sm font-semibold text-foreground mb-3">Derse Göre</h4>
          <div className="flex flex-wrap gap-2 mb-4">
            {(Object.keys(subjectConfig) as Subject[]).map(subject => {
              const config = subjectConfig[subject]
              const colors = colorClasses[config.color]
              const isActive = selectedSubject === subject
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => setSelectedSubject(subject)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? `${colors.bg} ${colors.text} border ${colors.border}`
                      : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {config.label}
                </button>
              )
            })}
          </div>

          <h4 className="text-sm font-semibold text-foreground mb-3">Duruma Göre</h4>
          <div className="flex gap-2">
            {[
              { key: "all", label: "Hepsi" },
              { key: "inProgress", label: "Devam Edenler" },
              { key: "completed", label: "Tamamlananlar" }
            ].map(option => (
              <button
                key={option.key}
                type="button"
                onClick={() => setShowCompleted(option.key as typeof showCompleted)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  showCompleted === option.key
                    ? "bg-neon-green/20 text-neon-green border border-neon-green/30"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Streak Banner */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20 rounded-2xl">
          <div className="p-2 bg-orange-500/20 rounded-xl">
            <Flame className="h-5 w-5 text-orange-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">{streak} gündür kaynak çalışıyorsun!</p>
            <p className="text-xs text-muted-foreground">Serini devam ettir</p>
          </div>
          <div className="flex gap-1">
            {[...Array(streak)].map((_, i) => (
              <Flame key={i} className="h-4 w-4 text-orange-400" />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="px-4 py-2">
        <div className="flex gap-3">
          <div className="flex-1 p-3 bg-card rounded-2xl border border-border/50">
            <p className="text-2xl font-bold text-foreground">{resources.length}</p>
            <p className="text-xs text-muted-foreground">Toplam Kaynak</p>
          </div>
          <div className="flex-1 p-3 bg-neon-green/10 rounded-2xl border border-neon-green/20">
            <p className="text-2xl font-bold text-neon-green">{completedCount}</p>
            <p className="text-xs text-muted-foreground">Tamamlanan</p>
          </div>
          <div className="flex-1 p-3 bg-neon-blue/10 rounded-2xl border border-neon-blue/20">
            <p className="text-2xl font-bold text-neon-blue">{resources.length - completedCount}</p>
            <p className="text-xs text-muted-foreground">Devam Eden</p>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-1 gap-3">
          {filteredResources.map(resource => {
            const typeConf = typeConfig[resource.type]
            const subjectConf = subjectConfig[resource.subject]
            const typeColors = colorClasses[typeConf.color]
            const subjectColors = colorClasses[subjectConf.color]

            return (
              <button
                key={resource.id}
                type="button"
                onClick={() => setSelectedResource(resource)}
                className={`relative p-4 bg-card rounded-3xl border ${typeColors.border} text-left transition-all hover:shadow-lg hover:${typeColors.glow} active:scale-[0.99]`}
              >
                <div className="flex gap-4">
                  {/* Icon/Thumbnail */}
                  <div className={`w-14 h-14 rounded-2xl ${typeColors.bg} flex items-center justify-center flex-shrink-0`}>
                    <typeConf.icon className={`h-7 w-7 ${typeColors.text}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground truncate pr-8">{resource.title}</h3>
                    {resource.author && (
                      <p className="text-xs text-muted-foreground mt-0.5">{resource.author}</p>
                    )}
                    
                    {/* Tags */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${subjectColors.bg} ${subjectColors.text}`}>
                        {subjectConf.label}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors.bg} ${typeColors.text}`}>
                        {typeConf.label}
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">
                          {resource.completed ? "Tamamlandı" : `%${resource.progress} tamamlandı`}
                        </span>
                        {resource.completed && (
                          <span className="flex items-center gap-1 text-xs text-neon-green">
                            <Check className="h-3 w-3" />
                            +50 XP
                          </span>
                        )}
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all ${resource.completed ? "bg-neon-green" : `bg-gradient-to-r from-neon-blue to-neon-purple`}`}
                          style={{ width: `${resource.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Completed Badge */}
                  {resource.completed && (
                    <div className="absolute top-3 right-3">
                      <div className="p-1.5 bg-neon-green/20 rounded-full">
                        <Check className="h-4 w-4 text-neon-green" />
                      </div>
                    </div>
                  )}
                </div>

                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              </button>
            )
          })}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
              <Book className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">Kaynak bulunamadı</p>
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        type="button"
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-4 z-30 flex items-center gap-2 px-5 py-3 bg-neon-green text-background font-bold rounded-full shadow-lg shadow-neon-green/30 hover:shadow-neon-green/50 transition-all active:scale-95"
      >
        <Plus className="h-5 w-5" />
        <span>Yeni Kaynak</span>
      </button>

      {/* Resource Detail Modal */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedResource(null)}
          />
          <div className="relative w-full max-w-lg bg-card rounded-t-3xl border-t border-border/50 p-6 animate-in slide-in-from-bottom duration-300">
            {/* Handle */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-muted-foreground/30 rounded-full" />
            
            {/* Close */}
            <button
              type="button"
              onClick={() => setSelectedResource(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary/50 transition-colors"
            >
              <X className="h-5 w-5 text-muted-foreground" />
            </button>

            {/* Content */}
            <div className="mt-4">
              {/* Type Icon */}
              <div className={`w-16 h-16 rounded-2xl ${colorClasses[typeConfig[selectedResource.type].color].bg} flex items-center justify-center mb-4`}>
                {React.createElement(typeConfig[selectedResource.type].icon, {
                  className: `h-8 w-8 ${colorClasses[typeConfig[selectedResource.type].color].text}`
                })}
              </div>

              <h2 className="text-xl font-bold text-foreground mb-1">{selectedResource.title}</h2>
              {selectedResource.author && (
                <p className="text-sm text-muted-foreground mb-3">{selectedResource.author}</p>
              )}

              {/* Tags */}
              <div className="flex gap-2 mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClasses[subjectConfig[selectedResource.subject].color].bg} ${colorClasses[subjectConfig[selectedResource.subject].color].text}`}>
                  {subjectConfig[selectedResource.subject].label}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClasses[typeConfig[selectedResource.type].color].bg} ${colorClasses[typeConfig[selectedResource.type].color].text}`}>
                  {typeConfig[selectedResource.type].label}
                </span>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Bu kaynaktan ne öğrendim?
                </label>
                <textarea
                  placeholder="Notlarını buraya yaz..."
                  className="w-full p-4 bg-secondary/50 border border-border/50 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-blue/50 resize-none h-24"
                />
              </div>

              {/* Progress Slider */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-foreground">İlerleme</label>
                  <span className={`text-sm font-bold ${selectedResource.completed ? "text-neon-green" : "text-neon-blue"}`}>
                    %{selectedResource.progress}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedResource.progress}
                  onChange={(e) => updateProgress(selectedResource.id, Number(e.target.value))}
                  className="w-full h-3 bg-secondary rounded-full appearance-none cursor-pointer accent-neon-blue"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>%0</span>
                  <span>%100</span>
                </div>
              </div>

              {/* Complete Button */}
              {!selectedResource.completed ? (
                <button
                  type="button"
                  onClick={() => markComplete(selectedResource.id)}
                  className="w-full py-4 bg-gradient-to-r from-neon-green to-emerald-500 text-background font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-neon-green/30 hover:shadow-neon-green/50 transition-all active:scale-[0.98]"
                >
                  <Check className="h-5 w-5" />
                  Kaynağı Tamamladım
                </button>
              ) : (
                <div className="w-full py-4 bg-neon-green/20 border border-neon-green/30 text-neon-green font-bold rounded-2xl flex items-center justify-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Tamamlandı! +50 XP
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Resource Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          <div className="relative w-full max-w-lg bg-card rounded-t-3xl border-t border-border/50 p-6 animate-in slide-in-from-bottom duration-300">
            {/* Handle */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-muted-foreground/30 rounded-full" />
            
            {/* Close */}
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary/50 transition-colors"
            >
              <X className="h-5 w-5 text-muted-foreground" />
            </button>

            <h2 className="text-xl font-bold text-foreground mt-4 mb-6">Yeni Kaynak Ekle</h2>

            {/* Title Input */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-foreground mb-2">Kaynak Adı</label>
              <input
                type="text"
                placeholder="Örn: TYT Matematik Soru Bankası"
                value={newResource.title}
                onChange={(e) => setNewResource(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 bg-secondary/50 border border-border/50 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-green/50"
              />
            </div>

            {/* Type Selection */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-foreground mb-2">Tür</label>
              <div className="flex flex-wrap gap-2">
                {typeFilters.map(type => {
                  const config = typeConfig[type]
                  const colors = colorClasses[config.color]
                  const isActive = newResource.type === type
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setNewResource(prev => ({ ...prev, type }))}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? `${colors.bg} ${colors.text} border ${colors.border}`
                          : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      <config.icon className="h-4 w-4" />
                      {config.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Subject Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-foreground mb-2">Ders</label>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(subjectConfig) as Subject[]).filter(s => s !== "all").map(subject => {
                  const config = subjectConfig[subject]
                  const colors = colorClasses[config.color]
                  const isActive = newResource.subject === subject
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => setNewResource(prev => ({ ...prev, subject }))}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        isActive
                          ? `${colors.bg} ${colors.text} border ${colors.border}`
                          : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      {config.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Add Button */}
            <button
              type="button"
              onClick={addResource}
              disabled={!newResource.title.trim()}
              className="w-full py-4 bg-gradient-to-r from-neon-green to-emerald-500 text-background font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-neon-green/30 hover:shadow-neon-green/50 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="h-5 w-5" />
              Kaynak Ekle
            </button>
          </div>
        </div>
      )}

      <BottomNavigation />
    </div>
  )
}

export { Loading }
