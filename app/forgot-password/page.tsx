"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Mail, ArrowLeft, CheckCircle, Send } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSent(true)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12">
      {/* Background glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 bg-neon-purple/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        {/* Back Button */}
        <Link
          href="/login"
          className="self-start flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Geri</span>
        </Link>

        {!isSent ? (
          <>
            {/* Icon */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-neon-purple/30 rounded-full blur-xl" />
              <div className="relative w-20 h-20 bg-card border-2 border-neon-purple/50 rounded-full flex items-center justify-center">
                <Lock className="w-10 h-10 text-neon-purple" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-foreground mb-2">Sifreni Sifirla</h1>
            <p className="text-muted-foreground text-center text-sm mb-8 max-w-xs text-balance">
              E-posta adresini gir, sana bir dogrulama baglantisi gondeRelim
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  placeholder="E-posta adresi"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 bg-card border-2 border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-purple focus:shadow-lg focus:shadow-neon-purple/20 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !email}
                className="relative w-full h-14 bg-neon-purple text-foreground font-bold text-lg rounded-full overflow-hidden transition-all hover:shadow-lg hover:shadow-neon-purple/30 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
                    <span>Gonderiliyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Baglanti Gonder</span>
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <>
            {/* Success State */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-neon-green/30 rounded-full blur-xl animate-pulse" />
              <div className="relative w-24 h-24 bg-card border-2 border-neon-green/50 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-neon-green" />
              </div>
            </div>

            <h1 className="text-2xl font-bold text-foreground mb-2">E-posta Gonderildi!</h1>
            <p className="text-muted-foreground text-center text-sm mb-8 max-w-xs text-balance">
              <span className="text-neon-green font-medium">{email}</span> adresine sifre sifirlama baglantisi gonderdik. Lutfen gelen kutunu kontrol et.
            </p>

            <div className="w-full space-y-3">
              <Link
                href="/login"
                className="block w-full h-14 bg-neon-green text-background font-bold text-lg rounded-full text-center leading-[3.5rem] hover:shadow-lg hover:shadow-neon-green/30 transition-all"
              >
                Giris Sayfasina Don
              </Link>
              
              <button
                type="button"
                onClick={() => {
                  setIsSent(false)
                  setEmail("")
                }}
                className="w-full h-12 text-muted-foreground hover:text-foreground transition-colors"
              >
                Farkli e-posta dene
              </button>
            </div>
          </>
        )}

        {/* Help text */}
        {!isSent && (
          <p className="mt-8 text-muted-foreground text-xs text-center max-w-xs">
            E-posta gelmediyse spam klasorunu kontrol et veya birkac dakika bekle
          </p>
        )}
      </div>
    </main>
  )
}

function Lock(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}
