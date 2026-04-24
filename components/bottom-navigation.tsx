"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, Heart, Briefcase, User } from "lucide-react"

interface NavItem {
  id: string
  icon: React.ElementType
  label: string
  href: string
  activeColor: string
  activeBg: string
}

const navItems: NavItem[] = [
  { id: "home", icon: Home, label: "Ana Sayfa", href: "/", activeColor: "text-neon-blue", activeBg: "bg-neon-blue/20" },
  { id: "explore", icon: Search, label: "Kesfet", href: "/explore", activeColor: "text-neon-green", activeBg: "bg-neon-green/20" },
  { id: "favorites", icon: Heart, label: "Favoriler", href: "/favorites", activeColor: "text-neon-pink", activeBg: "bg-neon-pink/20" },
  { id: "work", icon: Briefcase, label: "Calisma", href: "/study", activeColor: "text-neon-purple", activeBg: "bg-neon-purple/20" },
  { id: "profile", icon: User, label: "Profil", href: "/profile", activeColor: "text-neon-blue", activeBg: "bg-neon-blue/20" },
]

export function BottomNavigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-t border-border/50 px-2 pb-safe z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all ${
                isActive
                  ? `${item.activeBg} ${item.activeColor}`
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? item.activeColor : ""}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
