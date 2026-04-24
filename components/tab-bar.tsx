"use client"

import React from "react"

interface Tab {
  id: string
  label: string
}

interface TabBarProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tabId: string) => void
}

export function TabBar({ tabs, activeTab, onTabChange }: TabBarProps) {
  return (
    <div className="relative border-b border-border/50">
      <div className="flex">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`relative flex-1 py-3 px-4 text-sm font-semibold transition-colors ${
                isActive
                  ? "text-neon-blue"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
              {isActive && (
                <span 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-12 rounded-full bg-neon-blue"
                  style={{
                    boxShadow: "0 0 10px var(--neon-blue), 0 0 20px var(--neon-blue)",
                  }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
