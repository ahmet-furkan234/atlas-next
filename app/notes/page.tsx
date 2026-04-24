"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Pin, 
  Star, 
  Pencil, 
  Trash2, 
  X,
  Bold,
  Highlighter,
  CheckSquare,
  ImageIcon,
  FileText,
  Clock,
  Filter,
  SortDesc
} from "lucide-react"
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

interface Note {
  id: string
  title: string
  content: string
  subject: string
  date: string
  isPinned: boolean
  isFavorite: boolean
}

type SubjectKey = "all" | "matematik" | "turkce" | "fizik" | "kimya" | "biyoloji" | "tarih" | "cografya"

const subjects: { id: SubjectKey; label: string; color: string }[] = [
  { id: "all", label: "Tümü", color: "gray" },
  { id: "matematik", label: "Matematik", color: "blue" },
  { id: "turkce", label: "Türkçe", color: "pink" },
  { id: "fizik", label: "Fizik", color: "purple" },
  { id: "kimya", label: "Kimya", color: "green" },
  { id: "biyoloji", label: "Biyoloji", color: "cyan" },
  { id: "tarih", label: "Tarih", color: "amber" },
  { id: "cografya", label: "Coğrafya", color: "orange" },
]

const subjectColors: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  matematik: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", glow: "shadow-blue-500/20" },
  turkce: { bg: "bg-pink-500/10", border: "border-pink-500/30", text: "text-pink-400", glow: "shadow-pink-500/20" },
  fizik: { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400", glow: "shadow-purple-500/20" },
  kimya: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", glow: "shadow-green-500/20" },
  biyoloji: { bg: "bg-cyan-500/10", border: "border-cyan-500/30", text: "text-cyan-400", glow: "shadow-cyan-500/20" },
  tarih: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400", glow: "shadow-amber-500/20" },
  cografya: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", glow: "shadow-orange-500/20" },
}

const initialNotes: Note[] = [
  { id: "1", title: "Trigonometri Özet", content: "Sin, cos, tan formülleri ve uygulamaları...", subject: "matematik", date: "12 Oca 2026", isPinned: true, isFavorite: true },
  { id: "2", title: "Paragraf Teknikleri", content: "Ana fikir bulma, yardımcı düşünceler...", subject: "turkce", date: "11 Oca 2026", isPinned: true, isFavorite: false },
  { id: "3", title: "Newton Hareket Yasaları", content: "1. yasa: Eylemsizlik, 2. yasa: F=ma...", subject: "fizik", date: "10 Oca 2026", isPinned: false, isFavorite: true },
  { id: "4", title: "Periyodik Tablo Özellikleri", content: "Gruplar, periyotlar, metal-ametal...", subject: "kimya", date: "9 Oca 2026", isPinned: false, isFavorite: false },
  { id: "5", title: "Hücre Bölünmesi", content: "Mitoz ve mayoz bölünme aşamaları...", subject: "biyoloji", date: "8 Oca 2026", isPinned: false, isFavorite: false },
  { id: "6", title: "Osmanlı Kuruluş Dönemi", content: "Osman Bey, Orhan Bey, I. Murat...", subject: "tarih", date: "7 Oca 2026", isPinned: false, isFavorite: true },
  { id: "7", title: "Türkiye İklim Tipleri", content: "Karadeniz, Akdeniz, karasal iklim...", subject: "cografya", date: "6 Oca 2026", isPinned: false, isFavorite: false },
  { id: "8", title: "Limit ve Süreklilik", content: "Limit tanımı, limit teoremleri...", subject: "matematik", date: "5 Oca 2026", isPinned: false, isFavorite: false },
]

const quickFilters = [
  { id: "all", label: "Tümü", icon: FileText },
  { id: "favorites", label: "Favoriler", icon: Star },
  { id: "recent", label: "Son Eklenenler", icon: Clock },
  { id: "pinned", label: "Sabitlenmiş", icon: Pin },
]

const Loading = () => null

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState<SubjectKey>("all")
  const [quickFilter, setQuickFilter] = useState("all")
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [newTitle, setNewTitle] = useState("")
  const [newContent, setNewContent] = useState("")
  const [newSubject, setNewSubject] = useState<SubjectKey>("matematik")
  const [showFilters, setShowFilters] = useState(false)
  const searchParams = useSearchParams()

  const filteredNotes = notes
    .filter(note => {
      if (searchQuery && !note.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
      if (selectedSubject !== "all" && note.subject !== selectedSubject) return false
      if (quickFilter === "favorites" && !note.isFavorite) return false
      if (quickFilter === "pinned" && !note.isPinned) return false
      return true
    })
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1
      return 0
    })

  const openEditor = (note?: Note) => {
    if (note) {
      setEditingNote(note)
      setNewTitle(note.title)
      setNewContent(note.content)
      setNewSubject(note.subject as SubjectKey)
    } else {
      setEditingNote(null)
      setNewTitle("")
      setNewContent("")
      setNewSubject("matematik")
    }
    setIsEditorOpen(true)
  }

  const saveNote = () => {
    if (!newTitle.trim()) return

    if (editingNote) {
      setNotes(notes.map(n => 
        n.id === editingNote.id 
          ? { ...n, title: newTitle, content: newContent, subject: newSubject }
          : n
      ))
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title: newTitle,
        content: newContent,
        subject: newSubject,
        date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }),
        isPinned: false,
        isFavorite: false,
      }
      setNotes([newNote, ...notes])
    }
    setIsEditorOpen(false)
  }

  const togglePin = (id: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n))
  }

  const toggleFavorite = (id: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, isFavorite: !n.isFavorite } : n))
  }

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id))
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Link href="/study" className="p-2 rounded-xl bg-card hover:bg-muted transition-colors">
              <ArrowLeft className="h-5 w-5 text-foreground" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-foreground">Ders Notlarım</h1>
              <p className="text-xs text-muted-foreground">Notlarını düzenle, başarıyı yakala</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-xl transition-colors ${showFilters ? 'bg-neon-blue/20 text-neon-blue' : 'bg-card text-muted-foreground hover:text-foreground'}`}
          >
            <Filter className="h-5 w-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Notlarda ara..."
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-full text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue/50"
          />
        </div>
      </header>

      {/* Quick Filters */}
      {showFilters && (
        <div className="px-4 py-3 border-b border-border/50 bg-card/50">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {quickFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setQuickFilter(filter.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  quickFilter === filter.id
                    ? "bg-neon-purple/20 text-neon-purple border border-neon-purple/50"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <filter.icon className="h-3.5 w-3.5" />
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Subject Tabs */}
      <div className="px-4 py-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              type="button"
              onClick={() => setSelectedSubject(subject.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedSubject === subject.id
                  ? subject.id === "all" 
                    ? "bg-foreground text-background"
                    : `${subjectColors[subject.id]?.bg || 'bg-card'} ${subjectColors[subject.id]?.text || 'text-foreground'} border ${subjectColors[subject.id]?.border || 'border-border'}`
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {subject.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Count */}
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          {filteredNotes.length} not bulundu
        </span>
        <button type="button" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
          <SortDesc className="h-3.5 w-3.5" />
          Sırala
        </button>
      </div>

      {/* Notes Grid */}
      <div className="px-4 pb-24">
        <div className="grid grid-cols-1 gap-3">
          {filteredNotes.map((note) => {
            const colors = subjectColors[note.subject] || subjectColors.matematik
            return (
              <div
                key={note.id}
                className={`relative p-4 rounded-2xl border ${colors.border} ${colors.bg} transition-all hover:shadow-lg ${colors.glow}`}
              >
                {/* Pinned Badge */}
                {note.isPinned && (
                  <div className="absolute -top-1 -right-1 p-1.5 bg-amber-500 rounded-full shadow-lg shadow-amber-500/30">
                    <Pin className="h-3 w-3 text-black" />
                  </div>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${colors.bg} ${colors.text} border ${colors.border}`}>
                        {subjects.find(s => s.id === note.subject)?.label}
                      </span>
                      {note.isFavorite && (
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                      )}
                    </div>
                    <h3 className="font-bold text-foreground text-base truncate">{note.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{note.content}</p>
                    <span className="text-[10px] text-muted-foreground mt-2 block">{note.date}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => togglePin(note.id)}
                      className={`p-1.5 rounded-lg transition-colors ${note.isPinned ? 'bg-amber-500/20 text-amber-400' : 'bg-card text-muted-foreground hover:text-foreground'}`}
                    >
                      <Pin className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(note.id)}
                      className={`p-1.5 rounded-lg transition-colors ${note.isFavorite ? 'bg-amber-500/20 text-amber-400' : 'bg-card text-muted-foreground hover:text-foreground'}`}
                    >
                      <Star className={`h-4 w-4 ${note.isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditor(note)}
                      className="p-1.5 rounded-lg bg-card text-muted-foreground hover:text-neon-blue transition-colors"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteNote(note.id)}
                      className="p-1.5 rounded-lg bg-card text-muted-foreground hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredNotes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm">Henüz not eklenmemiş</p>
            <button
              type="button"
              onClick={() => openEditor()}
              className="mt-4 px-4 py-2 bg-neon-blue/20 text-neon-blue rounded-full text-sm font-medium"
            >
              İlk Notunu Ekle
            </button>
          </div>
        )}
      </div>

      {/* FAB - New Note */}
      <button
        type="button"
        onClick={() => openEditor()}
        className="fixed bottom-24 right-4 flex items-center gap-2 px-5 py-3 bg-neon-green text-black font-bold rounded-full shadow-lg shadow-neon-green/30 hover:shadow-neon-green/50 transition-all active:scale-95 z-40"
      >
        <Plus className="h-5 w-5" />
        Yeni Not
      </button>

      {/* Note Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsEditorOpen(false)}
          />
          <div className="relative w-full h-[90vh] bg-card/95 backdrop-blur-xl rounded-t-3xl border-t border-border/50 flex flex-col animate-in slide-in-from-bottom duration-300">
            {/* Editor Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/50">
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              >
                <X className="h-5 w-5 text-foreground" />
              </button>
              <h2 className="font-bold text-foreground">
                {editingNote ? "Notu Düzenle" : "Yeni Not"}
              </h2>
              <button
                type="button"
                onClick={saveNote}
                disabled={!newTitle.trim()}
                className="px-4 py-2 bg-neon-blue text-black font-bold rounded-full text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Kaydet
              </button>
            </div>

            {/* Subject Selector */}
            <div className="px-4 py-3 border-b border-border/50 overflow-x-auto scrollbar-hide">
              <div className="flex gap-2">
                {subjects.filter(s => s.id !== "all").map((subject) => {
                  const colors = subjectColors[subject.id]
                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => setNewSubject(subject.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                        newSubject === subject.id
                          ? `${colors?.bg} ${colors?.text} border ${colors?.border} shadow-md ${colors?.glow}`
                          : "bg-muted border border-border text-muted-foreground"
                      }`}
                    >
                      {subject.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Editor Content */}
            <div className="flex-1 p-4 overflow-y-auto">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Not başlığı..."
                className="w-full text-xl font-bold bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none mb-4"
              />
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Notlarını buraya yaz..."
                className="w-full h-64 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none resize-none text-sm leading-relaxed caret-neon-blue"
              />
            </div>

            {/* Editor Toolbar */}
            <div className="flex items-center gap-2 p-4 border-t border-border/50 bg-muted/50">
              <button type="button" className="p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-neon-blue/50 transition-colors">
                <Bold className="h-4 w-4" />
              </button>
              <button type="button" className="p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-neon-purple/50 transition-colors">
                <Highlighter className="h-4 w-4" />
              </button>
              <button type="button" className="p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-neon-green/50 transition-colors">
                <CheckSquare className="h-4 w-4" />
              </button>
              <button type="button" className="p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-neon-pink/50 transition-colors">
                <ImageIcon className="h-4 w-4" />
              </button>
              <button type="button" className="p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-amber-500/50 transition-colors">
                <FileText className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export const unstable_getServerSession = async () => {
  return null
}

export const unstable_getStaticProps = async () => {
  return {
    props: {},
  }
}

export const unstable_getStaticPaths = async () => {
  return {
    paths: [],
    fallback: false,
  }
}

export const unstable_revalidate = 0

export const unstable_generateStaticParams = async () => {
  return []
}

export const unstable_useSuspenseQuery = async () => {
  return null
}

export const unstable_useQuery = async () => {
  return null
}

export const unstable_useMutation = async () => {
  return null
}

export const unstable_useSWR = async () => {
  return null
}

export const unstable_useSWRInfinite = async () => {
  return null
}

export const unstable_useSWRConfig = async () => {
  return null
}

export const unstable_useSWRGlobalConfig = async () => {
  return null
}

export const unstable_useSWRGlobalMutation = async () => {
  return null
}

export const unstable_useSWRGlobalQuery = async () => {
  return null
}

export const unstable_useSWRGlobalInfiniteQuery = async () => {
  return null
}

export const unstable_useSWRGlobalConfigMutation = async () => {
  return null
}

export const unstable_useSWRGlobalConfigQuery = async () => {
  return null
}

export const unstable_useSWRGlobalConfigInfiniteQuery = async () => {
  return null
}

export const unstable_useSWRGlobalConfigMutationQuery = async () => {
  return null
}

export const unstable_useSWRGlobalConfigMutationInfiniteQuery = async () => {
  return null
}

export const unstable_useSWRGlobalConfigQueryInfiniteQuery = async () => {
  return null
}

export const unstable_useSWRGlobalConfigMutationQueryInfiniteQuery = async () => {
  return null
}

export const unstable_useSWRGlobalConfigMutationQueryInfiniteQuerySuspense = async () => {
  return null
}
