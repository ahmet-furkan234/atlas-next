"use client"

import { useState, useMemo, useEffect, useRef } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Check,
  Clock,
  RotateCcw,
  Circle,
  Flame,
  Zap,
  Search,
  X,
  BookOpen,
  FlaskConical,
  Calculator,
  Languages,
  Globe,
  Plus,
  BarChart2,
  Target,
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

// ─── Types ────────────────────────────────────────────────────────────────────
type ExamTab    = "TYT" | "AYT"
type TopicStatus = "todo" | "studying" | "done" | "review"
type FilterType  = "all" | "studying" | "done" | "review"
type Screen      = "overview" | "course" | "topic"

interface QuestionSession {
  id: string
  correct: number
  wrong: number
  empty: number
  createdAt: string
}

interface Subtopic {
  id: string
  name: string
  status: TopicStatus
  sessions?: QuestionSession[]
}

interface Topic {
  id: string
  name: string
  subtopics: Subtopic[]
}

interface Course {
  id: string
  name: string
  color: string
  icon: React.ReactNode
  topics: Topic[]
}

// ─── Status Config ─────────────────────────────────────────────────────────
const STATUS_CFG: Record<TopicStatus, {
  label: string; icon: React.ReactNode; pill: string; dot: string; next: TopicStatus
}> = {
  todo:     { label: "Baslanmadi", icon: <Circle   className="w-3 h-3" />, pill: "bg-muted/40 text-muted-foreground border-border/30",       dot: "bg-muted-foreground/30", next: "studying" },
  studying: { label: "Calisiyor",  icon: <Clock    className="w-3 h-3" />, pill: "bg-neon-blue/15 text-neon-blue border-neon-blue/30",        dot: "bg-neon-blue",           next: "done"     },
  done:     { label: "Tamam",      icon: <Check    className="w-3 h-3" />, pill: "bg-neon-green/15 text-neon-green border-neon-green/30",     dot: "bg-neon-green",          next: "review"   },
  review:   { label: "Tekrar",     icon: <RotateCcw className="w-3 h-3"/>, pill: "bg-amber-500/15 text-amber-400 border-amber-500/30",        dot: "bg-amber-400",           next: "todo"     },
}

// ─── Color Map ─────────────────────────────────────────────────────────────
const CM: Record<string, { bar: string; text: string; border: string; glow: string; bg: string }> = {
  "neon-blue":   { bar: "bg-neon-blue",   text: "text-neon-blue",   border: "border-neon-blue/30",   glow: "shadow-[0_0_20px_rgba(99,179,237,0.15)]",   bg: "bg-neon-blue/10"   },
  "neon-purple": { bar: "bg-neon-purple", text: "text-neon-purple", border: "border-neon-purple/30", glow: "shadow-[0_0_20px_rgba(192,132,252,0.15)]", bg: "bg-neon-purple/10" },
  "neon-green":  { bar: "bg-neon-green",  text: "text-neon-green",  border: "border-neon-green/30",  glow: "shadow-[0_0_20px_rgba(132,204,22,0.15)]",   bg: "bg-neon-green/10"  },
  "neon-pink":   { bar: "bg-neon-pink",   text: "text-neon-pink",   border: "border-neon-pink/30",   glow: "shadow-[0_0_20px_rgba(236,72,153,0.15)]",   bg: "bg-neon-pink/10"   },
}

// ─── Data ──────────────────────────────────────────────────────────────────
const INITIAL_DATA: Record<ExamTab, Course[]> = {
  TYT: [
    {
      id: "tyt-mat", name: "Matematik", color: "neon-purple",
      icon: <Calculator className="w-5 h-5" />,
      topics: [
        { id: "tm1", name: "Temel Kavramlar", subtopics: [
          { id: "ts1", name: "Sayilar ve Sayi Basamaklari", status: "done" },
          { id: "ts2", name: "Asal Sayilar", status: "done" },
          { id: "ts3", name: "Bolunebilme Kurallari", status: "studying" },
          { id: "ts4", name: "Ebob - Ekok", status: "todo" },
        ]},
        { id: "tm2", name: "Sayilar", subtopics: [
          { id: "ts5", name: "Rasyonel Sayilar", status: "todo" },
          { id: "ts6", name: "Tam Sayilar", status: "done" },
          { id: "ts7", name: "Ondalik Sayilar", status: "review" },
          { id: "ts8", name: "Kesirler", status: "todo" },
        ]},
        { id: "tm3", name: "Denklem ve Esitsizlikler", subtopics: [
          { id: "ts9",  name: "Birinci Dereceden Denklemler", status: "review" },
          { id: "ts10", name: "Esitsizlikler", status: "todo" },
          { id: "ts11", name: "Mutlak Deger", status: "todo" },
        ]},
        { id: "tm4", name: "Oran Orantı ve Yuzde", subtopics: [
          { id: "ts12", name: "Oran - Orantı", status: "todo" },
          { id: "ts13", name: "Yuzde Problemleri", status: "todo" },
          { id: "ts14", name: "Faiz Problemleri", status: "todo" },
        ]},
        { id: "tm5", name: "Problemler", subtopics: [
          { id: "ts15", name: "Yas Problemleri", status: "todo" },
          { id: "ts16", name: "Karisim Problemleri", status: "todo" },
          { id: "ts17", name: "Isci Problemleri", status: "todo" },
          { id: "ts18", name: "Hiz Problemleri", status: "todo" },
        ]},
      ],
    },
    {
      id: "tyt-turkce", name: "Turkce", color: "neon-blue",
      icon: <BookOpen className="w-5 h-5" />,
      topics: [
        { id: "tt1", name: "Sozcuk Turleri", subtopics: [
          { id: "tts1", name: "Isimler", status: "done" },
          { id: "tts2", name: "Sifatlar", status: "done" },
          { id: "tts3", name: "Zamirler", status: "studying" },
          { id: "tts4", name: "Fiiller", status: "todo" },
          { id: "tts5", name: "Zarflar", status: "todo" },
        ]},
        { id: "tt2", name: "Cumle Bilgisi", subtopics: [
          { id: "tts6", name: "Cumle Ogeleri", status: "todo" },
          { id: "tts7", name: "Cumle Cesitleri", status: "todo" },
          { id: "tts8", name: "Fiilimsi", status: "todo" },
        ]},
        { id: "tt3", name: "Anlam Bilgisi", subtopics: [
          { id: "tts9",  name: "Sozcukte Anlam", status: "todo" },
          { id: "tts10", name: "Cumlede Anlam", status: "todo" },
          { id: "tts11", name: "Paragraf", status: "todo" },
        ]},
        { id: "tt4", name: "Yazim ve Noktalama", subtopics: [
          { id: "tts12", name: "Yazim Kurallari", status: "review" },
          { id: "tts13", name: "Noktalama Isaretleri", status: "todo" },
        ]},
      ],
    },
    {
      id: "tyt-fen", name: "Fen Bilimleri", color: "neon-green",
      icon: <FlaskConical className="w-5 h-5" />,
      topics: [
        { id: "tf1", name: "Fizik Konulari", subtopics: [
          { id: "tfs1", name: "Hareket ve Kuvvet", status: "done" },
          { id: "tfs2", name: "Enerji", status: "todo" },
          { id: "tfs3", name: "Dalgalar", status: "todo" },
          { id: "tfs4", name: "Optik", status: "todo" },
        ]},
        { id: "tf2", name: "Kimya Konulari", subtopics: [
          { id: "tfs5", name: "Atom ve Periyodik Tablo", status: "studying" },
          { id: "tfs6", name: "Kimyasal Baglar", status: "todo" },
          { id: "tfs7", name: "Maddenin Halleri", status: "todo" },
        ]},
        { id: "tf3", name: "Biyoloji Konulari", subtopics: [
          { id: "tfs8",  name: "Hucre", status: "review" },
          { id: "tfs9",  name: "Sindirim Sistemi", status: "todo" },
          { id: "tfs10", name: "Dolasim Sistemi", status: "todo" },
        ]},
      ],
    },
    {
      id: "tyt-sosyal", name: "Sosyal Bilimler", color: "neon-pink",
      icon: <Globe className="w-5 h-5" />,
      topics: [
        { id: "tso1", name: "Tarih", subtopics: [
          { id: "tsos1", name: "Turk Tarihi Giris", status: "done" },
          { id: "tsos2", name: "Osmanli Devleti Kurulusu", status: "todo" },
          { id: "tsos3", name: "Kurtulus Savasi", status: "todo" },
        ]},
        { id: "tso2", name: "Cografya", subtopics: [
          { id: "tsos4", name: "Fiziki Cografya", status: "todo" },
          { id: "tsos5", name: "Iklim ve Bitki Ortusu", status: "todo" },
        ]},
        { id: "tso3", name: "Felsefe ve Din", subtopics: [
          { id: "tsos6", name: "Felsefeye Giris", status: "todo" },
          { id: "tsos7", name: "Din Kulturu Temel Kavramlar", status: "todo" },
        ]},
      ],
    },
  ],
  AYT: [
    {
      id: "ayt-mat", name: "Matematik", color: "neon-purple",
      icon: <Calculator className="w-5 h-5" />,
      topics: [
        { id: "am1", name: "Cebir", subtopics: [
          { id: "as1", name: "Polinomlar", status: "done" },
          { id: "as2", name: "Ikinci Dereceden Denklemler", status: "studying" },
          { id: "as3", name: "Karmasik Sayilar", status: "todo" },
        ]},
        { id: "am2", name: "Analiz", subtopics: [
          { id: "as4", name: "Limitler", status: "todo" },
          { id: "as5", name: "Turevler", status: "todo" },
          { id: "as6", name: "Integraller", status: "todo" },
        ]},
        { id: "am3", name: "Trigonometri ve Logaritma", subtopics: [
          { id: "as7", name: "Trigonometri", status: "todo" },
          { id: "as8", name: "Logaritma", status: "todo" },
          { id: "as9", name: "Ustel Denklemler", status: "todo" },
        ]},
      ],
    },
    {
      id: "ayt-fizik", name: "Fizik", color: "neon-blue",
      icon: <FlaskConical className="w-5 h-5" />,
      topics: [
        { id: "af1", name: "Mekanik", subtopics: [
          { id: "afs1", name: "Vektorler", status: "done" },
          { id: "afs2", name: "Kinematik", status: "studying" },
          { id: "afs3", name: "Dinamik", status: "todo" },
          { id: "afs4", name: "Is ve Enerji", status: "todo" },
        ]},
        { id: "af2", name: "Isı ve Termodinamik", subtopics: [
          { id: "afs5", name: "Sicaklik ve Isi", status: "todo" },
          { id: "afs6", name: "Hal Degisimleri", status: "todo" },
        ]},
        { id: "af3", name: "Elektrik ve Manyetizma", subtopics: [
          { id: "afs7", name: "Elektrik Alan", status: "todo" },
          { id: "afs8", name: "Elektrik Devreler", status: "todo" },
          { id: "afs9", name: "Manyetizma", status: "todo" },
        ]},
      ],
    },
    {
      id: "ayt-kimya", name: "Kimya", color: "neon-green",
      icon: <FlaskConical className="w-5 h-5" />,
      topics: [
        { id: "ak1", name: "Atom ve Baglari", subtopics: [
          { id: "aks1", name: "Modern Atom Teorisi", status: "done" },
          { id: "aks2", name: "Kimyasal Baglar", status: "done" },
        ]},
        { id: "ak2", name: "Gazlar ve Cozeltiler", subtopics: [
          { id: "aks3", name: "Gazlar", status: "studying" },
          { id: "aks4", name: "Sulu Cozeltiler", status: "todo" },
          { id: "aks5", name: "Asit-Baz", status: "todo" },
        ]},
        { id: "ak3", name: "Tepkimeler", subtopics: [
          { id: "aks6", name: "Kimyasal Tepkimeler", status: "todo" },
          { id: "aks7", name: "Tepkime Hizi", status: "todo" },
          { id: "aks8", name: "Kimyasal Denge", status: "todo" },
        ]},
      ],
    },
    {
      id: "ayt-bio", name: "Biyoloji", color: "neon-pink",
      icon: <FlaskConical className="w-5 h-5" />,
      topics: [
        { id: "ab1", name: "Hucre Biyolojisi", subtopics: [
          { id: "abs1", name: "Hucre Yapisi", status: "todo" },
          { id: "abs2", name: "Hucre Bolunmesi", status: "todo" },
        ]},
        { id: "ab2", name: "Kalitim ve Ekosistem", subtopics: [
          { id: "abs3", name: "Kalitim", status: "todo" },
          { id: "abs4", name: "Ekoloji", status: "todo" },
          { id: "abs5", name: "Evrim", status: "todo" },
        ]},
      ],
    },
  ],
}

// ─── XP Toast ─────────────────────────────────────────────────────────────
function XPToast({ visible }: { visible: boolean }) {
  return (
    <div className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-neon-green/20 border border-neon-green/40 text-neon-green text-sm font-bold shadow-lg pointer-events-none transition-all duration-500 ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
    }`}>
      <Zap className="w-4 h-4 fill-neon-green" />+10 XP
    </div>
  )
}

// ─── Circular Progress ─────────────────────────────────────────────────────
function CircularProgress({ pct, color, size = 56 }: { pct: number; color: string; size?: number }) {
  const r   = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size/2} cy={size/2} r={r} strokeWidth={4} fill="none" className="stroke-border/20" />
      <circle cx={size/2} cy={size/2} r={r} strokeWidth={4} fill="none"
        className={`transition-all duration-700 ease-out ${
          color === "neon-blue" ? "stroke-neon-blue" :
          color === "neon-purple" ? "stroke-neon-purple" :
          color === "neon-green" ? "stroke-neon-green" : "stroke-neon-pink"
        }`}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
      />
    </svg>
  )
}

// ─── Screen 1: Overview ────────────────────────────────────────────────────
function OverviewScreen({
  courses, activeTab, onSelectCourse, streak, stats,
}: {
  courses: Course[]
  activeTab: ExamTab
  onSelectCourse: (id: string) => void
  streak: number
  stats: { total: number; done: number; studying: number; review: number; pct: number }
}) {
  const tc = CM[activeTab === "TYT" ? "neon-blue" : "neon-purple"]
  return (
    <div className="flex-1 overflow-y-auto pb-32">
      {/* Overview card */}
      <div className="px-4 pt-4">
        <div className={`relative overflow-hidden rounded-3xl border ${tc.border} bg-card/60 backdrop-blur-sm p-5 ${tc.glow}`}>
          <div className={`absolute -top-10 -right-10 w-36 h-36 rounded-full ${tc.bar} opacity-10 blur-2xl pointer-events-none`} />
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground font-medium">Genel Ilerleme</p>
              <p className={`text-4xl font-black mt-0.5 ${tc.text}`}>%{stats.pct}</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/25">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-amber-400">{streak} gun</span>
            </div>
          </div>
          <div className="h-2.5 w-full rounded-full bg-border/20 overflow-hidden mb-4">
            <div className={`h-full rounded-full transition-all duration-1000 ease-out ${tc.bar} opacity-90`} style={{ width: `${stats.pct}%` }} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { count: stats.done,     label: "Tamamlandi", cls: "bg-neon-green/10 border-neon-green/20 text-neon-green" },
              { count: stats.studying, label: "Calisiyor",  cls: "bg-neon-blue/10 border-neon-blue/20 text-neon-blue"   },
              { count: stats.review,   label: "Tekrar",     cls: "bg-amber-500/10 border-amber-500/20 text-amber-400"   },
            ].map(({ count, label, cls }) => (
              <div key={label} className={`flex flex-col items-center py-2 rounded-2xl border ${cls}`}>
                <span className="text-base font-black leading-none">{count}</span>
                <span className="text-[10px] text-muted-foreground mt-1">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Course cards */}
      <div className="px-4 pt-4 space-y-3">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-0.5">Dersler</p>
        {courses.map(course => {
          const c      = CM[course.color] ?? CM["neon-blue"]
          const all    = course.topics.flatMap(t => t.subtopics)
          const total  = all.length
          const done   = all.filter(s => s.status === "done").length
          const study  = all.filter(s => s.status === "studying").length
          const rev    = all.filter(s => s.status === "review").length
          const pct    = total > 0 ? Math.round((done / total) * 100) : 0
          return (
            <button
              key={course.id}
              type="button"
              onClick={() => onSelectCourse(course.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-3xl border bg-card/50 backdrop-blur-sm transition-all active:scale-[0.98] hover:${c.border} ${c.border} hover:${c.glow}`}
            >
              {/* Circular Progress + Icon */}
              <div className="relative flex-shrink-0">
                <CircularProgress pct={pct} color={course.color} size={56} />
                <div className={`absolute inset-0 flex items-center justify-center ${c.text}`}>
                  {course.icon}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground text-sm">{course.name}</span>
                  <span className={`text-sm font-black ${c.text}`}>%{pct}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-border/20 overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-700 ${c.bar} opacity-80`} style={{ width: `${pct}%` }} />
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[11px] text-muted-foreground">{done}/{total} konu</span>
                  {study > 0 && <span className="text-[11px] text-neon-blue flex items-center gap-1"><Clock className="w-3 h-3" />{study}</span>}
                  {rev > 0   && <span className="text-[11px] text-amber-400 flex items-center gap-1"><RotateCcw className="w-3 h-3" />{rev}</span>}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─── Screen 2: Course Topics ───────────────────────────────────────────────
function CourseScreen({
  course, onSelectTopic, onBack,
}: {
  course: Course
  onSelectTopic: (topicId: string) => void
  onBack: () => void
}) {
  const c             = CM[course.color] ?? CM["neon-blue"]
  const [search, setSearch]       = useState("")
  const [filter, setFilter]       = useState<FilterType>("all")
  const [expanded, setExpanded]   = useState<Set<string>>(new Set([course.topics[0]?.id]))

  const filtered = useMemo(() => {
    return course.topics.map(topic => ({
      ...topic,
      subtopics: topic.subtopics.filter(s => {
        const matchSearch = s.name.toLowerCase().includes(search.toLowerCase())
        const matchFilter = filter === "all" || s.status === filter
        return matchSearch && matchFilter
      }),
    })).filter(t => t.subtopics.length > 0 || (search === "" && filter === "all"))
  }, [course.topics, search, filter])

  const allSubs    = course.topics.flatMap(t => t.subtopics)
  const total      = allSubs.length
  const done       = allSubs.filter(s => s.status === "done").length
  const pct        = total > 0 ? Math.round((done / total) * 100) : 0

  const toggleExpand = (id: string) =>
    setExpanded(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Course header */}
      <div className={`px-4 pt-4 pb-3 border-b border-border/20`}>
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-10 h-10 rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center ${c.text}`}>
            {course.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className={`font-bold text-base ${c.text}`}>{course.name}</p>
            <p className="text-xs text-muted-foreground">{done}/{total} alt konu tamamlandi</p>
          </div>
          <span className={`text-2xl font-black ${c.text}`}>%{pct}</span>
        </div>
        <div className="h-2 w-full rounded-full bg-border/20 overflow-hidden">
          <div className={`h-full rounded-full transition-all duration-700 ${c.bar} opacity-80`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Search + Filter */}
      <div className="px-4 py-3 space-y-2.5 border-b border-border/15">
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-secondary/40 border border-border/30">
          <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            placeholder="Konu ara..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />
          {search && (
            <button type="button" onClick={() => setSearch("")}>
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
          {([
            { key: "all",      label: "Tumu"        },
            { key: "studying", label: "Calisiyor"   },
            { key: "done",     label: "Tamamlandi"  },
            { key: "review",   label: "Tekrar"      },
          ] as { key: FilterType; label: string }[]).map(f => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                filter === f.key
                  ? `${c.bg} ${c.text} ${c.border}`
                  : "bg-secondary/30 text-muted-foreground border-border/20 hover:border-border/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topic accordion list */}
      <div className="flex-1 overflow-y-auto pb-28">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Search className="w-8 h-8 mb-3 opacity-30" />
            <p className="text-sm">Konu bulunamadi</p>
          </div>
        ) : (
          <div className="divide-y divide-border/10">
            {filtered.map(topic => {
              const isOpen     = expanded.has(topic.id)
              const subTotal   = topic.subtopics.length
              const subDone    = topic.subtopics.filter(s => s.status === "done").length
              const subStudy   = topic.subtopics.filter(s => s.status === "studying").length
              const subReview  = topic.subtopics.filter(s => s.status === "review").length
              const topicPct   = subTotal > 0 ? Math.round((subDone / subTotal) * 100) : 0
              return (
                <div key={topic.id}>
                  {/* Sticky topic header */}
                  <div className={`sticky top-0 z-10 bg-background/95 backdrop-blur-sm`}>
                    <button
                      type="button"
                      onClick={() => toggleExpand(topic.id)}
                      className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-semibold text-sm text-foreground">{topic.name}</span>
                          <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                            {subStudy > 0  && <span className="text-[10px] text-neon-blue font-medium flex items-center gap-0.5"><Clock className="w-3 h-3"/>{subStudy}</span>}
                            {subReview > 0 && <span className="text-[10px] text-amber-400 font-medium flex items-center gap-0.5"><RotateCcw className="w-3 h-3"/>{subReview}</span>}
                            <span className={`text-[11px] font-bold ${c.text}`}>{subDone}/{subTotal}</span>
                          </div>
                        </div>
                        <div className="h-1 w-full rounded-full bg-border/20 overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-500 ${c.bar} opacity-70`} style={{ width: `${topicPct}%` }} />
                        </div>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-muted-foreground/50 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>

                  {/* Subtopic rows — tap to go to detail */}
                  {isOpen && (
                    <div className="bg-card/20">
                      {topic.subtopics.map((sub, i) => {
                        const cfg = STATUS_CFG[sub.status]
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => onSelectTopic(topic.id)}
                            className={`w-full flex items-center gap-3 pl-8 pr-4 py-3 text-left transition-colors hover:bg-secondary/20 ${
                              i < topic.subtopics.length - 1 ? "border-b border-border/10" : ""
                            }`}
                          >
                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
                            <span className={`text-sm flex-1 min-w-0 leading-snug ${sub.status === "done" ? "text-muted-foreground/40 line-through" : "text-foreground/90"}`}>
                              {sub.name}
                            </span>
                            <div className={`flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${cfg.pill}`}>
                              {cfg.icon}
                              <span className="hidden sm:inline">{cfg.label}</span>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Question Log Sheet ────────────────────────────────────────────────────
function QuestionLogSheet({
  subtopic,
  onSave,
  onClose,
}: {
  subtopic: Subtopic
  onSave: (session: Omit<QuestionSession, "id" | "createdAt">) => void
  onClose: () => void
}) {
  const [correct, setCorrect] = useState(0)
  const [wrong,   setWrong]   = useState(0)
  const [empty,   setEmpty]   = useState(0)

  const handleSave = () => {
    onSave({ correct, wrong, empty })
    onClose()
  }

  const NumInput = ({
    label, value, onChange, color,
  }: {
    label: string; value: number; onChange: (v: number) => void; color: string
  }) => (
    <div className="flex items-center justify-between py-3 border-b border-border/20 last:border-0">
      <span className={`text-sm font-semibold ${color}`}>{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          className="w-9 h-9 rounded-xl bg-secondary/60 flex items-center justify-center text-lg font-bold text-foreground active:scale-90 transition-all"
        >-</button>
        <span className={`w-10 text-center text-xl font-black ${color}`}>{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="w-9 h-9 rounded-xl bg-secondary/60 flex items-center justify-center text-lg font-bold text-foreground active:scale-90 transition-all"
        >+</button>
      </div>
    </div>
  )

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border/40 rounded-t-3xl px-5 pt-4 pb-8 shadow-2xl animate-in slide-in-from-bottom duration-300">
        {/* Handle */}
        <div className="w-10 h-1 rounded-full bg-border/50 mx-auto mb-4" />

        {/* Title */}
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-base text-foreground">Soru Cozumu Ekle</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-secondary/50 transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground mb-5 truncate">{subtopic.name}</p>

        {/* Inputs */}
        <div className="bg-background/60 rounded-2xl px-4 mb-5">
          <NumInput label="Dogru"  value={correct} onChange={setCorrect} color="text-neon-green"  />
          <NumInput label="Yanlis" value={wrong}   onChange={setWrong}   color="text-neon-pink"   />
          <NumInput label="Bos"    value={empty}   onChange={setEmpty}   color="text-muted-foreground" />
        </div>

        {/* Total summary */}
        <div className="flex items-center justify-center gap-2 mb-5 text-xs text-muted-foreground">
          <span>Toplam: <span className="text-foreground font-bold">{correct + wrong + empty}</span> soru</span>
          {(correct + wrong) > 0 && (
            <>
              <span className="text-border">·</span>
              <span>Basari: <span className="text-neon-green font-bold">
                %{Math.round((correct / (correct + wrong + empty)) * 100)}
              </span></span>
            </>
          )}
        </div>

        {/* Save */}
        <button
          type="button"
          onClick={handleSave}
          disabled={correct + wrong + empty === 0}
          className="w-full py-4 rounded-full bg-neon-blue text-white font-bold text-sm disabled:opacity-40 active:scale-[0.98] transition-all"
        >
          Kaydet
        </button>
      </div>
    </>
  )
}

// ─── Screen 3: Topic Subtopics ─────────────────────────────────────────────
function TopicScreen({
  course, topic, onToggle, onBack, onLogQuestions,
}: {
  course: Course
  topic: Topic
  onToggle: (topicId: string, subId: string) => void
  onBack: () => void
  onLogQuestions: (topicId: string, subId: string, session: Omit<QuestionSession, "id" | "createdAt">) => void
}) {
  const c        = CM[course.color] ?? CM["neon-blue"]
  const total    = topic.subtopics.length
  const done     = topic.subtopics.filter(s => s.status === "done").length
  const pct      = total > 0 ? Math.round((done / total) * 100) : 0
  const [filter, setFilter]         = useState<FilterType>("all")
  const [logSheet, setLogSheet]     = useState<Subtopic | null>(null)

  const filtered = topic.subtopics.filter(s => filter === "all" || s.status === filter)

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Topic header */}
      <div className="px-4 pt-4 pb-3 border-b border-border/20">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground">{course.name}</p>
            <p className="font-bold text-foreground text-base">{topic.name}</p>
          </div>
          <span className={`text-2xl font-black ${c.text}`}>%{pct}</span>
        </div>
        <div className="h-2 w-full rounded-full bg-border/20 overflow-hidden mb-3">
          <div className={`h-full rounded-full transition-all duration-700 ${c.bar} opacity-80`} style={{ width: `${pct}%` }} />
        </div>
        {/* Mini filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {([
            { key: "all",      label: "Tumu"       },
            { key: "studying", label: "Calisiyor"  },
            { key: "done",     label: "Tamam"       },
            { key: "review",   label: "Tekrar"      },
          ] as { key: FilterType; label: string }[]).map(f => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                filter === f.key ? `${c.bg} ${c.text} ${c.border}` : "bg-secondary/30 text-muted-foreground border-border/20"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subtopic checklist */}
      <div className="flex-1 overflow-y-auto pb-28">
        <div className="divide-y divide-border/10">
          {filtered.map(sub => {
            const cfg      = STATUS_CFG[sub.status]
            const isDone   = sub.status === "done"
            const sessions = sub.sessions ?? []
            const total_q  = sessions.reduce((s, r) => s + r.correct + r.wrong + r.empty, 0)
            const total_c  = sessions.reduce((s, r) => s + r.correct, 0)
            const total_w  = sessions.reduce((s, r) => s + r.wrong,   0)
            const total_e  = sessions.reduce((s, r) => s + r.empty,   0)
            const acc      = total_q > 0 ? Math.round((total_c / total_q) * 100) : null
            return (
              <div
                key={sub.id}
                className={`px-4 py-3.5 transition-colors ${isDone ? "bg-neon-green/[0.03]" : ""}`}
              >
                {/* Row 1: name + status + +soru */}
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                  <span className={`text-sm flex-1 min-w-0 leading-snug truncate transition-all duration-200 ${isDone ? "text-muted-foreground/40 line-through" : "text-foreground"}`}>
                    {sub.name}
                  </span>
                  {/* + Soru button */}
                  <button
                    type="button"
                    onClick={() => setLogSheet(sub)}
                    className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-neon-blue/10 border border-neon-blue/25 text-neon-blue text-[11px] font-semibold hover:bg-neon-blue/20 transition-all active:scale-90"
                  >
                    <Plus className="w-3 h-3" />soru
                  </button>
                  {/* Status pill */}
                  <button
                    type="button"
                    onClick={() => onToggle(topic.id, sub.id)}
                    className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all duration-200 active:scale-90 ${cfg.pill}`}
                  >
                    {cfg.icon}
                    <span className="hidden xs:inline">{cfg.label}</span>
                  </button>
                </div>

                {/* Row 2: question stats (only if logged) */}
                {total_q > 0 && (
                  <div className="flex items-center gap-3 mt-2 pl-4">
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <BarChart2 className="w-3 h-3" />
                      <span>{total_q} soru cozuldu</span>
                      {sessions.length > 1 && (
                        <span className="text-muted-foreground/50">({sessions.length} seans)</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px]">
                      <Target className="w-3 h-3 text-neon-green" />
                      <span className={`font-semibold ${acc !== null && acc >= 70 ? "text-neon-green" : acc !== null && acc >= 40 ? "text-amber-400" : "text-neon-pink"}`}>
                        %{acc} basari
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground/60">
                      <span className="text-neon-green">{total_c}D</span>
                      <span className="text-neon-pink">{total_w}Y</span>
                      <span>{total_e}B</span>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Check className="w-8 h-8 mb-3 opacity-30" />
            <p className="text-sm">Bu filtrede konu yok</p>
          </div>
        )}
      </div>

      {/* Question Log Bottom Sheet */}
      {logSheet && (
        <QuestionLogSheet
          subtopic={logSheet}
          onSave={(session) => {
            onLogQuestions(topic.id, logSheet.id, session)
            setLogSheet(null)
          }}
          onClose={() => setLogSheet(null)}
        />
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────
export default function KonuTakibiPage() {
  const [activeTab,  setActiveTab]   = useState<ExamTab>("TYT")
  const [screen,     setScreen]      = useState<Screen>("overview")
  const [courseId,   setCourseId]    = useState<string | null>(null)
  const [topicId,    setTopicId]     = useState<string | null>(null)
  const [data,       setData]        = useState(INITIAL_DATA)
  const [streak]                     = useState(7)
  const [showXP,     setShowXP]      = useState(false)
  const xpTimer                      = useRef<ReturnType<typeof setTimeout> | null>(null)

  const courses     = data[activeTab]
  const activeCourse = courses.find(c => c.id === courseId) ?? null
  const activeTopic  = activeCourse?.topics.find(t => t.id === topicId) ?? null

  // Global stats
  const stats = useMemo(() => {
    const all     = courses.flatMap(c => c.topics.flatMap(t => t.subtopics))
    const total   = all.length
    const done    = all.filter(s => s.status === "done").length
    const studying = all.filter(s => s.status === "studying").length
    const review  = all.filter(s => s.status === "review").length
    const pct     = total > 0 ? Math.round((done / total) * 100) : 0
    return { total, done, studying, review, pct }
  }, [courses])

  const handleToggle = (tId: string, subId: string) => {
    if (!courseId) return
    let justDone = false
    setData(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(course =>
        course.id !== courseId ? course : {
          ...course,
          topics: course.topics.map(topic =>
            topic.id !== tId ? topic : {
              ...topic,
              subtopics: topic.subtopics.map(sub => {
                if (sub.id !== subId) return sub
                const next = STATUS_CFG[sub.status].next
                if (next === "done") justDone = true
                return { ...sub, status: next }
              }),
            }
          ),
        }
      ),
    }))
    if (justDone) {
      setShowXP(true)
      if (xpTimer.current) clearTimeout(xpTimer.current)
      xpTimer.current = setTimeout(() => setShowXP(false), 1800)
    }
  }

  const handleLogQuestions = (tId: string, subId: string, session: Omit<QuestionSession, "id" | "createdAt">) => {
    const newSession: QuestionSession = {
      ...session,
      id: `${subId}-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    setData(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(course =>
        course.id !== courseId ? course : {
          ...course,
          topics: course.topics.map(topic =>
            topic.id !== tId ? topic : {
              ...topic,
              subtopics: topic.subtopics.map(sub =>
                sub.id !== subId ? sub : {
                  ...sub,
                  sessions: [...(sub.sessions ?? []), newSession],
                }
              ),
            }
          ),
        }
      ),
    }))
    // XP toast on question log
    setShowXP(true)
    if (xpTimer.current) clearTimeout(xpTimer.current)
    xpTimer.current = setTimeout(() => setShowXP(false), 1800)
  }

  useEffect(() => () => { if (xpTimer.current) clearTimeout(xpTimer.current) }, [])

  // Back logic
  const handleBack = () => {
    if (screen === "topic") { setScreen("course"); setTopicId(null) }
    else if (screen === "course") { setScreen("overview"); setCourseId(null) }
  }

  // Breadcrumb title
  const breadcrumb =
    screen === "overview" ? null :
    screen === "course"   ? activeCourse?.name :
    activeTopic?.name

  const tabColor = activeTab === "TYT" ? "neon-blue" : "neon-purple"
  const tc       = CM[tabColor]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <XPToast visible={showXP} />

      {/* ── Header ── */}
      <header className="sticky top-0 z-40 bg-card/70 backdrop-blur-xl border-b border-border/25 flex-shrink-0">
        <div className="flex items-center gap-3 px-4 py-3">
          {screen === "overview" ? (
            <Link
              href="/study"
              className="w-9 h-9 rounded-full bg-secondary/50 border border-border/30 flex items-center justify-center flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-foreground" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleBack}
              className="w-9 h-9 rounded-full bg-secondary/50 border border-border/30 flex items-center justify-center flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-foreground" />
            </button>
          )}

          <div className="flex-1 min-w-0">
            {screen === "overview" ? (
              <>
                <h1 className="text-base font-bold text-foreground leading-tight">Konu Takibi</h1>
                <p className="text-xs text-muted-foreground leading-tight">Ilerlemeni takip et</p>
              </>
            ) : (
              <>
                <p className="text-xs text-muted-foreground leading-none truncate">
                  {activeTab}{activeCourse ? ` › ${activeCourse.name}` : ""}
                  {screen === "topic" && activeTopic ? ` › ${activeTopic.name}` : ""}
                </p>
                <p className="font-bold text-sm text-foreground leading-tight mt-0.5 truncate">{breadcrumb}</p>
              </>
            )}
          </div>

          {screen === "overview" && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/25 flex-shrink-0">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-xs font-bold text-amber-400">{streak}</span>
            </div>
          )}
        </div>

        {/* Exam Tab Switcher — only on overview */}
        {screen === "overview" && (
          <div className="flex px-4 border-t border-border/15">
            {(["TYT","AYT"] as ExamTab[]).map(tab => {
              const active = activeTab === tab
              const cc     = CM[tab === "TYT" ? "neon-blue" : "neon-purple"]
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => { setActiveTab(tab); setScreen("overview"); setCourseId(null); setTopicId(null) }}
                  className={`relative px-6 py-2.5 text-sm font-bold transition-all ${active ? cc.text : "text-muted-foreground"}`}
                >
                  {tab}
                  <div className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-t-full transition-all duration-300 ${cc.bar} ${active ? "opacity-100" : "opacity-0"}`} />
                </button>
              )
            })}
          </div>
        )}
      </header>

      {/* ── Screen Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {screen === "overview" && (
          <OverviewScreen
            courses={courses}
            activeTab={activeTab}
            onSelectCourse={(id) => { setCourseId(id); setScreen("course") }}
            streak={streak}
            stats={stats}
          />
        )}
        {screen === "course" && activeCourse && (
          <CourseScreen
            course={activeCourse}
            onSelectTopic={(tId) => { setTopicId(tId); setScreen("topic") }}
            onBack={handleBack}
          />
        )}
        {screen === "topic" && activeCourse && activeTopic && (
          <TopicScreen
            course={activeCourse}
            topic={activeTopic}
            onToggle={handleToggle}
            onBack={handleBack}
            onLogQuestions={handleLogQuestions}
          />
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}
