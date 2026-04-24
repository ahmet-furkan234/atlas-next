"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"
import { 
  ArrowLeft, 
  Moon,
  Sun,
  Bell, 
  RefreshCw, 
  Globe, 
  Trash2, 
  Lock, 
  LogOut,
  ChevronRight,
  Check
} from "lucide-react"

// Neon Toggle Switch Component
function NeonToggle({ 
  enabled, 
  onChange, 
  color = "blue" 
}: { 
  enabled: boolean
  onChange: (value: boolean) => void
  color?: "blue" | "green" | "purple" | "pink"
}) {
  const colors = {
    blue: "bg-neon-blue shadow-[0_0_12px_rgba(56,189,248,0.5)]",
    green: "bg-neon-green shadow-[0_0_12px_rgba(74,222,128,0.5)]",
    purple: "bg-neon-purple shadow-[0_0_12px_rgba(192,132,252,0.5)]",
    pink: "bg-neon-pink shadow-[0_0_12px_rgba(244,114,182,0.5)]"
  }

  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`
        relative w-14 h-8 rounded-full transition-all duration-300 cursor-pointer
        ${enabled ? colors[color] : "bg-muted"}
      `}
      aria-pressed={enabled}
    >
      <span
        className={`
          absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg
          transition-all duration-300 pointer-events-none
          ${enabled ? "left-7" : "left-1"}
        `}
      />
    </button>
  )
}

// Setting Card Component
function SettingCard({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <div className={`bg-card rounded-3xl border border-border/50 overflow-hidden ${className}`}>
      {children}
    </div>
  )
}

// Setting Row Component
function SettingRow({ 
  icon: Icon, 
  iconColor, 
  label, 
  children,
  onClick,
  showChevron = false,
  danger = false
}: { 
  icon: React.ElementType
  iconColor: string
  label: string
  children?: React.ReactNode
  onClick?: () => void
  showChevron?: boolean
  danger?: boolean
}) {
  const Wrapper = onClick ? "button" : "div"
  
  return (
    <Wrapper
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`
        flex items-center justify-between p-4 w-full
        ${onClick ? "active:bg-muted/50 transition-colors" : ""}
        ${danger ? "text-red-400" : ""}
      `}
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl ${iconColor}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className={`font-medium ${danger ? "text-red-400" : "text-foreground"}`}>
          {label}
        </span>
      </div>
      <div className="flex items-center gap-2">
        {children}
        {showChevron && <ChevronRight className="h-5 w-5 text-muted-foreground" />}
      </div>
    </Wrapper>
  )
}

// Sub-option Row
function SubOption({ 
  label, 
  enabled, 
  onChange 
}: { 
  label: string
  enabled: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between py-3 px-4 pl-14">
      <span className="text-sm text-muted-foreground">{label}</span>
      <NeonToggle enabled={enabled} onChange={onChange} color="purple" />
    </div>
  )
}

// Segmented Control
function SegmentedControl({ 
  options, 
  selected, 
  onChange 
}: { 
  options: { value: string; label: string }[]
  selected: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex bg-muted rounded-full p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`
            px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
            ${selected === option.value 
              ? "bg-neon-blue text-background shadow-[0_0_12px_rgba(56,189,248,0.4)]" 
              : "text-muted-foreground hover:text-foreground"
            }
          `}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

// Language Selector
function LanguageSelector({ 
  selected, 
  onChange 
}: { 
  selected: string
  onChange: (value: string) => void
}) {
  const languages = [
    { value: "tr", label: "Turkce", flag: "🇹🇷" },
    { value: "en", label: "English", flag: "🇬🇧" }
  ]

  return (
    <div className="flex gap-2">
      {languages.map((lang) => (
        <button
          key={lang.value}
          type="button"
          onClick={() => onChange(lang.value)}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
            transition-all duration-300 border
            ${selected === lang.value 
              ? "bg-neon-green/20 border-neon-green text-neon-green shadow-[0_0_12px_rgba(74,222,128,0.3)]" 
              : "bg-muted border-transparent text-muted-foreground hover:text-foreground"
            }
          `}
        >
          <span>{lang.flag}</span>
          <span>{lang.label}</span>
          {selected === lang.value && <Check className="h-4 w-4" />}
        </button>
      ))}
    </div>
  )
}

export default function SettingsPage() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [notifyFavorites, setNotifyFavorites] = useState(true)
  const [notifyGoals, setNotifyGoals] = useState(true)
  const [notifyTrending, setNotifyTrending] = useState(false)
  const [updateFrequency, setUpdateFrequency] = useState("daily")
  const [language, setLanguage] = useState("tr")
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [cacheCleared, setCacheCleared] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDarkMode = mounted ? resolvedTheme === "dark" : true
  
  const handleThemeToggle = (enabled: boolean) => {
    setTheme(enabled ? "dark" : "light")
  }
  
  const handleClearCache = () => {
    setShowClearConfirm(false)
    setCacheCleared(true)
    setTimeout(() => setCacheCleared(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Link
              href="/study"
              className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-foreground" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-foreground">Ayarlar</h1>
              <p className="text-xs text-muted-foreground">Uygulamayi kendine gore ozellestir</p>
            </div>
          </div>
        </div>
      </header>

      <main className="p-4 space-y-4">
        {/* Appearance */}
        <SettingCard>
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-neon-purple/20 text-neon-purple">
                <Moon className="h-5 w-5" />
              </div>
              <span className="font-medium text-foreground">Karanlik Mod</span>
            </div>
            <button
              type="button"
              onClick={() => handleThemeToggle(!isDarkMode)}
              className={`
                relative w-14 h-8 rounded-full transition-all duration-300 cursor-pointer
                ${isDarkMode ? "bg-neon-purple shadow-[0_0_12px_rgba(192,132,252,0.5)]" : "bg-muted"}
              `}
              aria-pressed={isDarkMode}
            >
              <span
                className={`
                  absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg
                  transition-all duration-300 pointer-events-none
                  ${isDarkMode ? "left-7" : "left-1"}
                `}
              />
            </button>
          </div>
        </SettingCard>

        {/* Notifications */}
        <SettingCard>
          <SettingRow
            icon={Bell}
            iconColor="bg-neon-blue/20 text-neon-blue"
            label="Bildirimler"
          >
            <NeonToggle enabled={notifications} onChange={setNotifications} color="blue" />
          </SettingRow>
          
          {notifications && (
            <div className="border-t border-border/50">
              <SubOption
                label="Favorilerde degisiklik olunca bildir"
                enabled={notifyFavorites}
                onChange={setNotifyFavorites}
              />
              <SubOption
                label="Gunluk hedef hatirlatmasi"
                enabled={notifyGoals}
                onChange={setNotifyGoals}
              />
              <SubOption
                label="Trend bolumler bildirimi"
                enabled={notifyTrending}
                onChange={setNotifyTrending}
              />
            </div>
          )}
        </SettingCard>

        {/* Data Update Frequency */}
        <SettingCard>
          <div className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-neon-green/20 text-neon-green">
                <RefreshCw className="h-5 w-5" />
              </div>
              <span className="font-medium text-foreground">Veri Guncelleme Sikligi</span>
            </div>
            <SegmentedControl
              options={[
                { value: "daily", label: "Gunluk" },
                { value: "weekly", label: "Haftalik" },
                { value: "manual", label: "Manuel" }
              ]}
              selected={updateFrequency}
              onChange={setUpdateFrequency}
            />
          </div>
        </SettingCard>

        {/* Language */}
        <SettingCard>
          <div className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                <Globe className="h-5 w-5" />
              </div>
              <span className="font-medium text-foreground">Dil</span>
            </div>
            <LanguageSelector selected={language} onChange={setLanguage} />
          </div>
        </SettingCard>

        {/* Cache & Data */}
        <SettingCard>
          <SettingRow
            icon={Trash2}
            iconColor="bg-amber-500/20 text-amber-400"
            label="Onbellegi Temizle"
            onClick={() => setShowClearConfirm(true)}
            showChevron
          />
        </SettingCard>

        {/* Account */}
        <SettingCard>
          <Link href="/forgot-password">
            <SettingRow
              icon={Lock}
              iconColor="bg-neon-pink/20 text-neon-pink"
              label="Sifre Degistir"
              showChevron
            />
          </Link>
          <div className="border-t border-border/50">
            <SettingRow
              icon={LogOut}
              iconColor="bg-red-500/20 text-red-400"
              label="Cikis Yap"
              onClick={() => {}}
              danger
            />
          </div>
        </SettingCard>

        {/* Data Source Info */}
        <div className="text-center pt-4 space-y-1">
          <p className="text-xs text-muted-foreground">
            Veriler YOK Atlas kaynaklarina dayanmaktadir.
          </p>
          <p className="text-xs text-muted-foreground">
            Son guncelleme: 12.01.2026
          </p>
          <p className="text-xs text-muted-foreground/50 mt-4">
            Versiyon 1.0.0
          </p>
        </div>
      </main>

      {/* Clear Cache Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowClearConfirm(false)}
          />
          <div className="relative bg-card rounded-3xl border border-border/50 p-6 max-w-sm w-full shadow-2xl">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 rounded-full bg-amber-500/20 mb-4">
                <Trash2 className="h-8 w-8 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                Onbellegi Temizle
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Tum onbellek verileri silinecek. Bu islem geri alinamaz.
              </p>
              <div className="flex gap-3 w-full">
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 py-3 rounded-full bg-muted text-foreground font-semibold
                           hover:bg-muted/80 transition-colors"
                >
                  Iptal
                </button>
                <button
                  type="button"
                  onClick={handleClearCache}
                  className="flex-1 py-3 rounded-full bg-amber-500 text-background font-semibold
                           shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:bg-amber-400 transition-colors"
                >
                  Temizle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cache Cleared Toast */}
      {cacheCleared && (
        <div className="fixed bottom-8 left-4 right-4 z-50 flex justify-center">
          <div className="bg-neon-green/20 border border-neon-green rounded-full px-6 py-3
                        flex items-center gap-2 shadow-[0_0_20px_rgba(74,222,128,0.3)]">
            <Check className="h-5 w-5 text-neon-green" />
            <span className="text-neon-green font-medium">Onbellek temizlendi</span>
          </div>
        </div>
      )}
    </div>
  )
}
