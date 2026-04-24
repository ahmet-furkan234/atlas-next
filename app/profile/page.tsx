"use client"

import React, { useState } from "react"
import { 
  ArrowLeft, Camera, Check, ChevronRight, ChevronDown, LogOut, Moon, Bell, Shield, HelpCircle,
  User, Mail, GraduationCap, Lock, Trash2, AlertTriangle, X
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BottomNavigation } from "@/components/bottom-navigation"
import { CitySelector } from "@/components/city-selector"

// ─── Types ────────────────────────────────────────────────────────────────────
interface ChipOption {
  id: string
  label: string
}

// ─── Constants ────────────────────────────────────────────────────────────────
const scoreTypes: ChipOption[] = [
  { id: "say", label: "SAY" },
  { id: "ea", label: "EA" },
  { id: "soz", label: "SOZ" },
  { id: "dil", label: "DIL" },
]

const universityTypes: ChipOption[] = [
  { id: "state", label: "Devlet" },
  { id: "private", label: "Vakif" },
  { id: "both", label: "Farketmez" },
]

const scholarshipOptions: ChipOption[] = [
  { id: "full", label: "%100 Burs" },
  { id: "75", label: "%75 Burs" },
  { id: "50", label: "%50 Burs" },
  { id: "25", label: "%25 Burs" },
  { id: "none", label: "Burssuz" },
]

const grades = [
  { value: "9", label: "9. Sinif" },
  { value: "10", label: "10. Sinif" },
  { value: "11", label: "11. Sinif" },
  { value: "12", label: "12. Sinif" },
  { value: "mezun", label: "Mezun" },
]

const scoreTypeLabels: Record<string, { short: string; full: string }> = {
  say: { short: "SAY", full: "Sayisal" },
  ea: { short: "EA", full: "Esit Agirlik" },
  soz: { short: "SOZ", full: "Sozel" },
  dil: { short: "DIL", full: "Dil" },
}

// ─── Components ───────────────────────────────────────────────────────────────
function SelectableChip({ 
  option, isSelected, onToggle, color = "blue"
}: { 
  option: ChipOption; isSelected: boolean; onToggle: () => void; color?: "blue" | "green" | "purple" | "pink"
}) {
  const colorClasses = {
    blue:   { active: "bg-neon-blue/20 border-neon-blue text-neon-blue",     inactive: "bg-secondary/50 border-border text-muted-foreground hover:border-neon-blue/50" },
    green:  { active: "bg-neon-green/20 border-neon-green text-neon-green",  inactive: "bg-secondary/50 border-border text-muted-foreground hover:border-neon-green/50" },
    purple: { active: "bg-neon-purple/20 border-neon-purple text-neon-purple", inactive: "bg-secondary/50 border-border text-muted-foreground hover:border-neon-purple/50" },
    pink:   { active: "bg-neon-pink/20 border-neon-pink text-neon-pink",     inactive: "bg-secondary/50 border-border text-muted-foreground hover:border-neon-pink/50" }
  }
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 active:scale-95 ${isSelected ? colorClasses[color].active : colorClasses[color].inactive}`}
    >
      {isSelected && <Check className="inline-block h-3.5 w-3.5 mr-1.5" />}
      {option.label}
    </button>
  )
}

function PreferenceCard({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="bg-card rounded-3xl border border-border p-4">
      <h3 className="text-foreground font-bold text-base mb-1">{title}</h3>
      {description && <p className="text-muted-foreground text-xs mb-3">{description}</p>}
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function SettingsItem({ icon: Icon, label, value, onClick }: { icon: React.ElementType; label: string; value?: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-3 w-full p-3 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
      <div className="p-2 rounded-xl bg-neon-blue/10"><Icon className="h-5 w-5 text-neon-blue" /></div>
      <span className="flex-1 text-left text-foreground font-medium">{label}</span>
      {value && <span className="text-muted-foreground text-sm">{value}</span>}
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </button>
  )
}

function Toggle({ enabled, onChange, color = "blue" }: { enabled: boolean; onChange: () => void; color?: "blue" | "green" }) {
  const bg = enabled ? (color === "green" ? "bg-neon-green shadow-neon-green/40" : "bg-neon-blue shadow-neon-blue/40") : "bg-muted"
  return (
    <button type="button" onClick={onChange} className={`w-12 h-7 rounded-full transition-all relative shadow-lg ${bg}`}>
      <div className={`absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all ${enabled ? "left-5" : "left-0.5"}`} />
    </button>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const router = useRouter()
  
  // Personal info
  const [username, setUsername]       = useState("ahmet_yks2025")
  const [email, setEmail]             = useState("ahmet@example.com")
  const [grade, setGrade]             = useState("12")
  const [showGradeDropdown, setShowGradeDropdown] = useState(false)

  // Preferences
  const [selectedScoreType, setSelectedScoreType] = useState<string | null>("say")
  const [targetScore, setTargetScore]             = useState<number | null>(450)
  const [showScoreInput, setShowScoreInput]       = useState(false)
  const [tempScore, setTempScore]                 = useState<string>("")
  const [selectedCities, setSelectedCities]       = useState<string[]>(["Istanbul", "Ankara", "Izmir"])
  const [selectedUniType, setSelectedUniType]     = useState<string>("both")
  const [selectedScholarships, setSelectedScholarships] = useState<string[]>(["full", "75", "50"])

  // Settings
  const [notifications, setNotifications]   = useState(true)
  const [dailyReminder, setDailyReminder]   = useState(true)

  // UI state
  const [saved, setSaved]               = useState(false)
  const [isSaving, setIsSaving]         = useState(false)
  const [showScoreTypeWarning, setShowScoreTypeWarning] = useState(false)
  const [showDeleteModal, setShowDeleteModal]           = useState(false)
  const [expandedSection, setExpandedSection]           = useState<"personal" | "prefs" | "settings" | null>("personal")

  const handleTargetScoreClick = () => {
    if (!selectedScoreType) {
      setShowScoreTypeWarning(true)
      setTimeout(() => setShowScoreTypeWarning(false), 3000)
      return
    }
    setTempScore(targetScore?.toString() || "")
    setShowScoreInput(true)
  }

  const handleScoreSubmit = () => {
    const score = parseInt(tempScore)
    if (score >= 100 && score <= 500) {
      setTargetScore(score)
      setSaved(false)
    }
    setShowScoreInput(false)
  }

  const toggleScholarship = (id: string) => {
    setSelectedScholarships(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    setSaved(false)
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(r => setTimeout(r, 1200))
    setIsSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDelete = async () => {
    await new Promise(r => setTimeout(r, 1000))
    router.push("/welcome")
  }

  const toggleSection = (s: "personal" | "prefs" | "settings") => setExpandedSection(expandedSection === s ? null : s)

  return (
    <div className="min-h-screen bg-background pb-36">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="p-2 -ml-2 rounded-xl hover:bg-secondary/50 transition-colors">
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </Link>
          <h1 className="text-foreground font-bold text-lg">Profil</h1>
          <div className="w-9" />
        </div>
      </header>

      <main className="px-4 py-6 space-y-5">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-neon-blue/30 blur-xl scale-110" />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-1">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <span className="text-3xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">AY</span>
              </div>
            </div>
            <button type="button" className="absolute bottom-0 right-0 p-2 rounded-full bg-neon-blue text-background shadow-lg shadow-neon-blue/30">
              <Camera className="h-4 w-4" />
            </button>
          </div>

          {/* Target score chip */}
          <button
            type="button"
            onClick={handleTargetScoreClick}
            className={`mt-4 px-4 py-2 rounded-full border transition-all ${
              selectedScoreType && targetScore
                ? "bg-neon-green/20 border-neon-green/30"
                : selectedScoreType ? "bg-neon-blue/10 border-neon-blue/30 hover:bg-neon-blue/20" : "bg-secondary/30 border-border/50"
            }`}
          >
            {selectedScoreType && targetScore ? (
              <div className="flex flex-col items-center">
                <span className="text-neon-green font-bold text-sm">Hedef Puan: {targetScore}+</span>
                <span className="text-muted-foreground text-xs mt-0.5">AYT · {scoreTypeLabels[selectedScoreType]?.full}</span>
              </div>
            ) : selectedScoreType ? (
              <span className="text-neon-blue font-medium text-sm">Hedef puan belirle</span>
            ) : (
              <span className="text-muted-foreground text-sm">Hedef puan belirle</span>
            )}
          </button>
          {showScoreTypeWarning && <p className="mt-2 text-xs text-amber-400 animate-pulse">Once bir puan turu secmelisin</p>}
        </div>

        {/* ─── Collapsible: Personal Info ─── */}
        <div className="bg-card rounded-3xl border border-border overflow-hidden">
          <button type="button" onClick={() => toggleSection("personal")} className="w-full flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-neon-blue" />
              <span className="font-bold text-foreground">Kisisel Bilgiler</span>
            </div>
            <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${expandedSection === "personal" ? "rotate-180" : ""}`} />
          </button>
          {expandedSection === "personal" && (
            <div className="px-4 pb-4 space-y-4">
              {/* Username */}
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Kullanici Adi</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => { setUsername(e.target.value); setSaved(false) }}
                    className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border/50 rounded-2xl text-foreground focus:outline-none focus:border-neon-blue transition-all"
                  />
                </div>
              </div>
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">E-posta</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setSaved(false) }}
                    className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border/50 rounded-2xl text-foreground focus:outline-none focus:border-neon-blue transition-all"
                  />
                </div>
              </div>
              {/* Grade */}
              <div className="space-y-1.5 relative">
                <label className="text-xs text-muted-foreground">Sinif Seviyesi</label>
                <button
                  type="button"
                  onClick={() => setShowGradeDropdown(!showGradeDropdown)}
                  className="w-full flex items-center gap-3 pl-10 pr-4 py-3 bg-background/50 border border-border/50 rounded-2xl text-foreground text-left focus:outline-none focus:border-neon-green transition-all"
                >
                  <GraduationCap className="absolute left-3.5 h-4 w-4 text-muted-foreground" />
                  <span>{grades.find(g => g.value === grade)?.label}</span>
                  <ChevronDown className={`ml-auto h-4 w-4 text-muted-foreground transition-transform ${showGradeDropdown ? "rotate-180" : ""}`} />
                </button>
                {showGradeDropdown && (
                  <div className="absolute left-0 right-0 mt-1 bg-card border border-border rounded-2xl overflow-hidden z-20 shadow-xl">
                    {grades.map(g => (
                      <button
                        key={g.value}
                        type="button"
                        onClick={() => { setGrade(g.value); setShowGradeDropdown(false); setSaved(false) }}
                        className={`w-full px-4 py-3 text-left hover:bg-neon-green/10 transition-colors ${grade === g.value ? "bg-neon-green/20 text-neon-green" : "text-foreground"}`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ─── Collapsible: Preferences ─── */}
        <div className="bg-card rounded-3xl border border-border overflow-hidden">
          <button type="button" onClick={() => toggleSection("prefs")} className="w-full flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-neon-purple" />
              <span className="font-bold text-foreground">Tercih Ayarlari</span>
            </div>
            <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${expandedSection === "prefs" ? "rotate-180" : ""}`} />
          </button>
          {expandedSection === "prefs" && (
            <div className="px-4 pb-4 space-y-4">
              {/* Score type */}
              <PreferenceCard title="Puan Turu" description="Hangi puan turuyle tercih edeceksin?">
                {scoreTypes.map(t => (
                  <SelectableChip key={t.id} option={t} isSelected={selectedScoreType === t.id} onToggle={() => { setSelectedScoreType(t.id); setSaved(false) }} color="blue" />
                ))}
              </PreferenceCard>
              {/* Cities */}
              <CitySelector selectedCities={selectedCities} onCitiesChange={(c) => { setSelectedCities(c); setSaved(false) }} />
              {/* Uni type */}
              <PreferenceCard title="Universite Turu" description="Devlet mi vakif mi tercih ediyorsun?">
                {universityTypes.map(t => (
                  <SelectableChip key={t.id} option={t} isSelected={selectedUniType === t.id} onToggle={() => { setSelectedUniType(t.id); setSaved(false) }} color="green" />
                ))}
              </PreferenceCard>
              {/* Scholarship */}
              <PreferenceCard title="Burs Tercihi" description="Kabul edebilecegin burs oranlarini sec">
                {scholarshipOptions.map(o => (
                  <SelectableChip key={o.id} option={o} isSelected={selectedScholarships.includes(o.id)} onToggle={() => toggleScholarship(o.id)} color="pink" />
                ))}
              </PreferenceCard>
            </div>
          )}
        </div>

        {/* ─── Collapsible: Settings ─── */}
        <div className="bg-card rounded-3xl border border-border overflow-hidden">
          <button type="button" onClick={() => toggleSection("settings")} className="w-full flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-neon-green" />
              <span className="font-bold text-foreground">Ayarlar</span>
            </div>
            <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${expandedSection === "settings" ? "rotate-180" : ""}`} />
          </button>
          {expandedSection === "settings" && (
            <div className="px-4 pb-4 space-y-4">
              {/* Notifications toggle */}
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-neon-blue/10 flex items-center justify-center"><Bell className="h-4 w-4 text-neon-blue" /></div>
                  <div>
                    <p className="text-foreground font-medium text-sm">Bildirimler</p>
                    <p className="text-xs text-muted-foreground">Uygulama bildirimlerini ac/kapat</p>
                  </div>
                </div>
                <Toggle enabled={notifications} onChange={() => { setNotifications(!notifications); setSaved(false) }} color="blue" />
              </div>
              {/* Daily reminder toggle */}
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-neon-green/10 flex items-center justify-center"><GraduationCap className="h-4 w-4 text-neon-green" /></div>
                  <div>
                    <p className="text-foreground font-medium text-sm">Gunluk Hatirlatici</p>
                    <p className="text-xs text-muted-foreground">Hedef hatirlatmalarini al</p>
                  </div>
                </div>
                <Toggle enabled={dailyReminder} onChange={() => { setDailyReminder(!dailyReminder); setSaved(false) }} color="green" />
              </div>

              {/* Theme / Privacy / Help */}
              <div className="space-y-2 pt-2">
                <SettingsItem icon={Moon} label="Tema" value="Karanlik" />
                <SettingsItem icon={Shield} label="Gizlilik" />
                <SettingsItem icon={HelpCircle} label="Yardim & Destek" />
              </div>

              {/* Password change */}
              <Link href="/forgot-password" className="flex items-center justify-between py-3 px-4 bg-background/50 rounded-2xl hover:bg-neon-purple/10 transition-colors group mt-2">
                <div className="flex items-center gap-3">
                  <Lock className="h-5 w-5 text-neon-purple" />
                  <span className="text-foreground font-medium text-sm">Sifre Degistir</span>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Delete account */}
              <div className="mt-4 p-4 bg-red-500/5 rounded-2xl border border-red-500/20">
                <button type="button" onClick={() => setShowDeleteModal(true)} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-transparent border border-red-500/40 text-red-400 font-medium hover:bg-red-500/10 transition-all">
                  <Trash2 className="h-4 w-4" />
                  Hesabi Sil
                </button>
                <p className="text-xs text-muted-foreground text-center mt-2">Bu islem geri alinamaz.</p>
              </div>

              {/* Logout */}
              <button type="button" className="flex items-center gap-3 w-full p-3 rounded-2xl bg-destructive/10 hover:bg-destructive/20 transition-colors mt-2">
                <div className="p-2 rounded-xl bg-destructive/20"><LogOut className="h-5 w-5 text-destructive" /></div>
                <span className="text-destructive font-medium">Cikis Yap</span>
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Fixed Save Button */}
      <div className="fixed bottom-20 left-0 right-0 px-4 pb-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 active:scale-[0.98] ${
            saved
              ? "bg-neon-green text-background shadow-lg shadow-neon-green/30"
              : "bg-neon-blue text-background shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50"
          }`}
        >
          {isSaving ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Kaydediliyor...
            </span>
          ) : saved ? (
            <span className="flex items-center justify-center gap-2"><Check className="h-5 w-5" />Kaydedildi!</span>
          ) : (
            "Degisiklikleri Kaydet"
          )}
        </button>
      </div>

      <BottomNavigation />

      {/* Score Input Modal */}
      {showScoreInput && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowScoreInput(false)} />
          <div className="relative bg-card rounded-3xl p-6 w-full max-w-sm border border-border shadow-xl">
            <h3 className="text-lg font-bold text-foreground mb-2">Hedef Puan Belirle</h3>
            <p className="text-sm text-muted-foreground mb-4">{selectedScoreType && `AYT · ${scoreTypeLabels[selectedScoreType]?.full}`}</p>
            <input
              type="number"
              min="100"
              max="500"
              value={tempScore}
              onChange={(e) => setTempScore(e.target.value)}
              placeholder="Ornegin: 450"
              className="w-full px-4 py-3 rounded-2xl bg-secondary/50 border border-border text-foreground text-center text-xl font-bold placeholder:text-muted-foreground/50 focus:outline-none focus:border-neon-blue/50 focus:ring-2 focus:ring-neon-blue/20"
            />
            <p className="text-xs text-muted-foreground mt-2 text-center">100 - 500 arasi bir deger gir</p>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setShowScoreInput(false)} className="flex-1 py-3 rounded-2xl bg-secondary/50 text-foreground font-medium hover:bg-secondary/70 transition-colors">Iptal</button>
              <button type="button" onClick={handleScoreSubmit} disabled={!tempScore || parseInt(tempScore) < 100 || parseInt(tempScore) > 500} className="flex-1 py-3 rounded-2xl bg-neon-blue text-background font-bold disabled:opacity-50 hover:shadow-lg hover:shadow-neon-blue/30 transition-all">Kaydet</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
          <div className="relative bg-card rounded-3xl border border-border/50 p-6 max-w-sm w-full space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 mx-auto rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
            <h3 className="text-xl font-bold text-foreground text-center">Hesabi Silmek Istediginize Emin Misiniz?</h3>
            <p className="text-muted-foreground text-sm text-center">Tum verileriniz kalici olarak silinecektir.</p>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowDeleteModal(false)} className="flex-1 py-3 rounded-2xl bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors">Vazgec</button>
              <button type="button" onClick={handleDelete} className="flex-1 py-3 rounded-2xl bg-red-500 text-white font-medium hover:bg-red-600 transition-colors">Evet, Sil</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
