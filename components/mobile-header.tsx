"use client"

import { Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MobileHeader() {
  return (
    <header className="flex items-center justify-between py-4 px-1">
      <div className="flex flex-col">
        <span className="text-muted-foreground text-sm">Merhaba 👋</span>
        <h1 className="text-foreground text-xl font-bold">YKS Takip</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-secondary/50 hover:bg-secondary relative"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-neon-pink ring-2 ring-background" />
          <span className="sr-only">Bildirimler</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-neon-blue/20 ring-2 ring-neon-blue/40 hover:bg-neon-blue/30"
        >
          <User className="h-5 w-5 text-neon-blue" />
          <span className="sr-only">Profil</span>
        </Button>
      </div>
    </header>
  )
}
