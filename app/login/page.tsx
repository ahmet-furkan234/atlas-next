"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, Sparkles, AlertCircle, X } from "lucide-react"

interface FieldErrors {
  email?: string
  password?: string
}

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [serverError, setServerError] = useState<string | null>(null)

  const validateForm = (): boolean => {
    const errors: FieldErrors = {}
    
    if (!email.trim()) {
      errors.email = "E-posta adresi gerekli"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Gecerli bir e-posta adresi girin"
    }
    
    if (!password) {
      errors.password = "Sifre gerekli"
    } else if (password.length < 6) {
      errors.password = "Sifre en az 6 karakter olmali"
    }
    
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError(null)
    
    if (!validateForm()) return
    
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simulate random server error for demo (30% chance)
      if (Math.random() < 0.3) {
        throw new Error("invalid_credentials")
      }
      
      router.push("/")
    } catch (error) {
      if (error instanceof Error && error.message === "invalid_credentials") {
        setServerError("E-posta veya sifre hatali.")
      } else {
        setServerError("Bir hata olustu. Lutfen tekrar deneyin.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors(prev => ({ ...prev, [field]: undefined }))
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12">
      {/* Background glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-neon-purple/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        {/* App Logo */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-neon-blue/30 rounded-3xl blur-xl animate-pulse" />
          <div className="relative w-24 h-24 bg-card border-2 border-neon-blue/50 rounded-3xl flex items-center justify-center shadow-lg shadow-neon-blue/20">
            <Sparkles className="w-12 h-12 text-neon-blue" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-foreground mb-2">Giris Yap</h1>
        <p className="text-muted-foreground text-center mb-8 text-balance">
          Hedeflerine kaldigin yerden devam et
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* Server Error Alert */}
          {serverError && (
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-destructive/10 border border-destructive/30">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive flex-1">{serverError}</p>
              <button
                type="button"
                onClick={() => setServerError(null)}
                className="p-1 rounded-full hover:bg-destructive/20 transition-colors"
              >
                <X className="w-4 h-4 text-destructive" />
              </button>
            </div>
          )}

          {/* Email Input */}
          <div>
            <div className="relative">
              <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${fieldErrors.email ? "text-destructive" : "text-muted-foreground"}`}>
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                placeholder="E-posta adresi"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearFieldError("email") }}
                className={`w-full h-14 pl-12 pr-4 bg-card border-2 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none transition-all ${
                  fieldErrors.email 
                    ? "border-destructive focus:border-destructive focus:shadow-lg focus:shadow-destructive/20" 
                    : "border-border focus:border-neon-blue focus:shadow-lg focus:shadow-neon-blue/20"
                }`}
              />
            </div>
            {fieldErrors.email && (
              <p className="mt-1.5 ml-4 text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <div className="relative">
              <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${fieldErrors.password ? "text-destructive" : "text-muted-foreground"}`}>
                <Lock className="w-5 h-5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Sifre"
                value={password}
                onChange={(e) => { setPassword(e.target.value); clearFieldError("password") }}
                className={`w-full h-14 pl-12 pr-14 bg-card border-2 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none transition-all ${
                  fieldErrors.password 
                    ? "border-destructive focus:border-destructive focus:shadow-lg focus:shadow-destructive/20" 
                    : "border-border focus:border-neon-blue focus:shadow-lg focus:shadow-neon-blue/20"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="mt-1.5 ml-4 text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {fieldErrors.password}
              </p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-neon-blue hover:text-neon-blue/80 transition-colors"
            >
              Sifremi Unuttum?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="relative w-full h-14 bg-neon-blue text-background font-bold text-lg rounded-full overflow-hidden transition-all hover:shadow-lg hover:shadow-neon-blue/30 active:scale-[0.98] disabled:opacity-70"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer" />
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                <span>Giris yapiliyor...</span>
              </div>
            ) : (
              "Giris Yap"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 w-full my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-muted-foreground text-sm">veya</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Social Login */}
        <div className="flex gap-4 w-full">
          <button
            type="button"
            className="flex-1 h-12 bg-card border border-border rounded-full flex items-center justify-center gap-2 text-foreground hover:border-muted-foreground/50 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-sm font-medium">Google</span>
          </button>
          <button
            type="button"
            className="flex-1 h-12 bg-card border border-border rounded-full flex items-center justify-center gap-2 text-foreground hover:border-muted-foreground/50 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <span className="text-sm font-medium">Apple</span>
          </button>
        </div>

        {/* Register Link */}
        <p className="mt-8 text-muted-foreground text-sm">
          Hesabin yok mu?{" "}
          <Link href="/register" className="text-neon-green font-semibold hover:text-neon-green/80 transition-colors">
            Kayit Ol
          </Link>
        </p>
      </div>
    </main>
  )
}
