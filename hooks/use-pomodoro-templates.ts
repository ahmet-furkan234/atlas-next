"use client"

import { useState, useEffect, useCallback } from "react"

export interface PomodoroTemplate {
  id: string
  name: string
  focusDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  longBreakFrequency: number
  createdAt: number
}

const STORAGE_KEY = "pomodoro-templates"

const defaultTemplates: PomodoroTemplate[] = [
  {
    id: "default-1",
    name: "YKS Odak Serisi",
    focusDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakFrequency: 4,
    createdAt: Date.now() - 10000,
  },
  {
    id: "default-2",
    name: "Derin Calisma",
    focusDuration: 50,
    shortBreakDuration: 10,
    longBreakDuration: 30,
    longBreakFrequency: 3,
    createdAt: Date.now() - 5000,
  },
  {
    id: "default-3",
    name: "Hizli Tekrar",
    focusDuration: 15,
    shortBreakDuration: 5,
    longBreakDuration: 20,
    longBreakFrequency: 4,
    createdAt: Date.now() - 2000,
  },
]

export function usePomodoroTemplates() {
  const [templates, setTemplates] = useState<PomodoroTemplate[]>(defaultTemplates)
  const [activeId, setActiveId] = useState<string>("default-1")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed: PomodoroTemplate[] = JSON.parse(stored)
        if (parsed.length > 0) setTemplates(parsed)
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTemplates))
      }
      const storedId = localStorage.getItem(STORAGE_KEY + "-active")
      if (storedId) setActiveId(storedId)
    } catch {}
  }, [])

  const saveTemplate = useCallback((t: Omit<PomodoroTemplate, "id" | "createdAt">) => {
    const newTemplate: PomodoroTemplate = {
      ...t,
      id: `tmpl-${Date.now()}`,
      createdAt: Date.now(),
    }
    setTemplates(prev => {
      const updated = [...prev, newTemplate]
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
    setActiveId(newTemplate.id)
    try { localStorage.setItem(STORAGE_KEY + "-active", newTemplate.id) } catch {}
    return newTemplate.id
  }, [])

  const deleteTemplate = useCallback((id: string) => {
    setTemplates(prev => {
      const updated = prev.filter(t => t.id !== id)
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
    setActiveId(prev => {
      const fallback = templates.find(t => t.id !== id)?.id ?? "default-1"
      const next = prev === id ? fallback : prev
      try { localStorage.setItem(STORAGE_KEY + "-active", next) } catch {}
      return next
    })
  }, [templates])

  const selectTemplate = useCallback((id: string) => {
    setActiveId(id)
    try { localStorage.setItem(STORAGE_KEY + "-active", id) } catch {}
  }, [])

  const activeTemplate = templates.find(t => t.id === activeId) ?? templates[0]

  return { templates, activeTemplate, activeId, saveTemplate, deleteTemplate, selectTemplate, mounted }
}
