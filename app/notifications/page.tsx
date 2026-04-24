"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Bell, 
  TrendingUp, 
  Heart, 
  Star, 
  AlertCircle, 
  CheckCircle,
  Trash2,
  Settings,
  ChevronRight,
  Sparkles,
  Users,
  GraduationCap,
  Calendar
} from "lucide-react"

type NotificationType = "ranking" | "favorite" | "trending" | "alert" | "success" | "reminder" | "social"

interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  time: string
  read: boolean
  link?: string
}

const notificationConfig: Record<NotificationType, { icon: React.ElementType; color: string; bgColor: string; glowColor: string }> = {
  ranking: { 
    icon: TrendingUp, 
    color: "text-neon-green", 
    bgColor: "bg-neon-green/10",
    glowColor: "shadow-[0_0_15px_rgba(132,204,22,0.3)]"
  },
  favorite: { 
    icon: Heart, 
    color: "text-neon-pink", 
    bgColor: "bg-neon-pink/10",
    glowColor: "shadow-[0_0_15px_rgba(236,72,153,0.3)]"
  },
  trending: { 
    icon: Sparkles, 
    color: "text-neon-purple", 
    bgColor: "bg-neon-purple/10",
    glowColor: "shadow-[0_0_15px_rgba(168,85,247,0.3)]"
  },
  alert: { 
    icon: AlertCircle, 
    color: "text-amber-400", 
    bgColor: "bg-amber-400/10",
    glowColor: "shadow-[0_0_15px_rgba(251,191,36,0.3)]"
  },
  success: { 
    icon: CheckCircle, 
    color: "text-neon-blue", 
    bgColor: "bg-neon-blue/10",
    glowColor: "shadow-[0_0_15px_rgba(59,130,246,0.3)]"
  },
  reminder: { 
    icon: Calendar, 
    color: "text-cyan-400", 
    bgColor: "bg-cyan-400/10",
    glowColor: "shadow-[0_0_15px_rgba(34,211,238,0.3)]"
  },
  social: { 
    icon: Users, 
    color: "text-orange-400", 
    bgColor: "bg-orange-400/10",
    glowColor: "shadow-[0_0_15px_rgba(251,146,60,0.3)]"
  },
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "ranking",
    title: "Siralama Guncellendi",
    message: "Yazilim Muhendisligi bolumu siralamasi 1.245'e yukseldi",
    time: "2 saat once",
    read: false,
    link: "/department/1"
  },
  {
    id: "2",
    type: "favorite",
    title: "Kontenjan Degisikligi",
    message: "Favori bolumun Bilgisayar Muhendisligi kontenjani 85'e cikti",
    time: "3 saat once",
    read: false,
    link: "/department/2"
  },
  {
    id: "3",
    type: "trending",
    title: "Yeni Trend Bolum",
    message: "Yapay Zeka Muhendisligi bu hafta en cok aranan bolum oldu",
    time: "5 saat once",
    read: false,
    link: "/explore"
  },
  {
    id: "4",
    type: "alert",
    title: "Tercih Donemi Yaklasti",
    message: "YKS tercih donemi 2 hafta sonra basliyor, simdi hazirlan!",
    time: "1 gun once",
    read: true,
    link: "/preference-robot"
  },
  {
    id: "5",
    type: "success",
    title: "Hedef Tamamlandi",
    message: "Bugunun calisma hedefini basariyla tamamladin!",
    time: "1 gun once",
    read: true
  },
  {
    id: "6",
    type: "reminder",
    title: "Gunluk Hatirlatma",
    message: "Bugun henuz calisma oturumu baslatmadin",
    time: "2 gun once",
    read: true,
    link: "/pomodoro"
  },
  {
    id: "7",
    type: "social",
    title: "Topluluk Guncellemesi",
    message: "5.000+ ogrenci bu hafta Tercih Robotu'nu kullandi",
    time: "3 gun once",
    read: true
  },
  {
    id: "8",
    type: "ranking",
    title: "Puan Analizi Hazir",
    message: "2024 YKS puan analizleri guncellendi, simdi incele",
    time: "4 gun once",
    read: true,
    link: "/results"
  },
]

function NotificationCard({ 
  notification, 
  onRead, 
  onDelete 
}: { 
  notification: Notification
  onRead: (id: string) => void
  onDelete: (id: string) => void
}) {
  const config = notificationConfig[notification.type]
  const Icon = config.icon
  
  const CardWrapper = notification.link ? Link : "div"
  const cardProps = notification.link ? { href: notification.link } : {}
  
  return (
    <div className="relative group">
      <CardWrapper
        {...cardProps}
        onClick={() => !notification.read && onRead(notification.id)}
        className={`
          block relative p-4 rounded-2xl border transition-all duration-300
          ${notification.read 
            ? "bg-card/50 border-border/30" 
            : `bg-card border-border/50 ${config.glowColor}`
          }
          ${notification.link ? "hover:scale-[1.02] active:scale-[0.98]" : ""}
        `}
      >
        {/* Unread indicator */}
        {!notification.read && (
          <div className={`absolute top-4 right-4 w-2.5 h-2.5 rounded-full ${config.bgColor.replace('/10', '')} animate-pulse`} />
        )}
        
        <div className="flex gap-3">
          {/* Icon */}
          <div className={`shrink-0 p-2.5 rounded-xl ${config.bgColor}`}>
            <Icon className={`h-5 w-5 ${config.color}`} />
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className={`font-semibold text-sm ${notification.read ? "text-muted-foreground" : "text-foreground"}`}>
                {notification.title}
              </h3>
            </div>
            <p className={`text-sm mt-1 leading-relaxed ${notification.read ? "text-muted-foreground/70" : "text-muted-foreground"}`}>
              {notification.message}
            </p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-muted-foreground/60">{notification.time}</span>
              {notification.link && (
                <ChevronRight className={`h-4 w-4 ${notification.read ? "text-muted-foreground/40" : "text-muted-foreground"}`} />
              )}
            </div>
          </div>
        </div>
      </CardWrapper>
      
      {/* Delete button on hover */}
      <button
        type="button"
        onClick={() => onDelete(notification.id)}
        className="absolute -right-2 -top-2 p-1.5 rounded-full bg-destructive/90 text-white opacity-0 group-hover:opacity-100 transition-opacity scale-90 hover:scale-100"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [filter, setFilter] = useState<"all" | "unread">("all")
  
  const unreadCount = notifications.filter(n => !n.read).length
  const filteredNotifications = filter === "unread" 
    ? notifications.filter(n => !n.read) 
    : notifications
  
  const handleRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }
  
  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }
  
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }
  
  const handleClearAll = () => {
    setNotifications([])
  }
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Link 
              href="/"
              className="p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-foreground" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-foreground">Bildirimler</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-muted-foreground">{unreadCount} okunmamis bildirim</p>
              )}
            </div>
          </div>
          
          <Link
            href="/settings"
            className="p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <Settings className="h-5 w-5 text-muted-foreground" />
          </Link>
        </div>
        
        {/* Filter tabs */}
        <div className="flex items-center gap-2 px-4 pb-3">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === "all"
                ? "bg-neon-blue/20 text-neon-blue"
                : "bg-secondary/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            Tumumu
          </button>
          <button
            type="button"
            onClick={() => setFilter("unread")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              filter === "unread"
                ? "bg-neon-blue/20 text-neon-blue"
                : "bg-secondary/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            Okunmamis
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-neon-blue text-[10px] text-background font-bold">
                {unreadCount}
              </span>
            )}
          </button>
          
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="ml-auto text-xs text-neon-blue hover:underline"
            >
              Tumunu okundu isaretle
            </button>
          )}
        </div>
      </header>
      
      {/* Notifications List */}
      <main className="p-4 pb-24">
        {filteredNotifications.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onRead={handleRead}
                onDelete={handleDelete}
              />
            ))}
            
            {/* Clear all button */}
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-4 py-3 rounded-2xl border border-destructive/30 text-destructive text-sm font-medium hover:bg-destructive/10 transition-colors"
              >
                Tum Bildirimleri Temizle
              </button>
            )}
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-20">
            <div className="p-6 rounded-full bg-secondary/50 mb-4">
              <Bell className="h-12 w-12 text-muted-foreground/50" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {filter === "unread" ? "Tum bildirimler okundu" : "Bildirim yok"}
            </h3>
            <p className="text-sm text-muted-foreground text-center max-w-[250px]">
              {filter === "unread" 
                ? "Harika! Tum bildirimlerini okudun." 
                : "Yeni bildirimler burada gorunecek."
              }
            </p>
            {filter === "unread" && (
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-4 px-6 py-2 rounded-full bg-neon-blue/20 text-neon-blue text-sm font-medium"
              >
                Tum bildirimleri gor
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
