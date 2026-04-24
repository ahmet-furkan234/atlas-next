"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, User, ChevronDown, Check, AlertCircle, X } from "lucide-react"

const scoreTypes = [
  { id: "say", label: "SAY (Sayisal)" },
  { id: "ea", label: "EA (Esit Agirlik)" },
  { id: "soz", label: "SOZ (Sozel)" },
  { id: "dil", label: "DIL (Dil)" },
]

const gradeOptions = [
  { id: "11", label: "11. Sinif" },
  { id: "12", label: "12. Sinif" },
  { id: "mezun", label: "Mezun" },
]

interface FieldErrors {
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
  grade?: string
  scoreType?: string
}

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [serverError, setServerError] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    grade: "",
    scoreType: "",
  })

  const [showGradeDropdown, setShowGradeDropdown] = useState(false)
  const [showScoreDropdown, setShowScoreDropdown] = useState(false)

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setFieldErrors(prev => ({ ...prev, [field]: undefined }))
  }

  const validateStep1 = (): boolean => {
    const errors: FieldErrors = {}
    
    if (!formData.username.trim()) {
      errors.username = "Kullanici adi gerekli"
    } else if (formData.username.length < 3) {
      errors.username = "Kullanici adi en az 3 karakter olmali"
    }
    
    if (!formData.email.trim()) {
      errors.email = "E-posta adresi gerekli"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Gecerli bir e-posta adresi girin"
    }
    
    if (!formData.password) {
      errors.password = "Sifre gerekli"
    } else if (formData.password.length < 6) {
      errors.password = "Sifre en az 6 karakter olmali"
    }
    
    if (!formData.confirmPassword) {
      errors.confirmPassword = "Sifre tekrari gerekli"
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Sifreler eslesmiyor"
    }
    
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validateStep2 = (): boolean => {
    const errors: FieldErrors = {}
    
    if (!formData.grade) {
      errors.grade = "Sinif seviyesi secin"
    }
    
    if (!formData.scoreType) {
      errors.scoreType = "Puan turu secin"
    }
    
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleNextStep = () => {
    setServerError(null)
    if (validateStep1()) {
      setStep(2)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError(null)
    
    if (!validateStep2()) return
    
    setIsLoading(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simulate email already exists error (30% chance for demo)
      if (Math.random() < 0.3) {
        throw new Error("email_exists")
      }
      
      router.push("/")
    } catch (error) {
      if (error instanceof Error && error.message === "email_exists") {
        setServerError("Bu e-posta adresi zaten kayitli.")
        setStep(1) // Go back to step 1 to show email error
      } else {
        setServerError("Bir hata olustu. Lutfen tekrar deneyin.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const isStep1Valid = formData.username && formData.email && formData.password && formData.confirmPassword && formData.password === formData.confirmPassword
  const isStep2Valid = formData.grade && formData.scoreType

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12">
      {/* Background glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-neon-green/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-neon-purple/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-sm">
        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className={`w-3 h-3 rounded-full transition-all ${step >= 1 ? "bg-neon-green shadow-lg shadow-neon-green/50" : "bg-muted"}`} />
          <div className={`w-8 h-1 rounded-full transition-all ${step >= 2 ? "bg-neon-green" : "bg-muted"}`} />
          <div className={`w-3 h-3 rounded-full transition-all ${step >= 2 ? "bg-neon-green shadow-lg shadow-neon-green/50" : "bg-muted"}`} />
        </div>

        {/* Card with glassmorphism */}
        <div className="relative">
          <div className="absolute inset-0 bg-neon-green/5 rounded-3xl blur-xl" />
          <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-6 shadow-2xl">
            {/* Title */}
            <h1 className="text-2xl font-bold text-foreground text-center mb-2">
              {step === 1 ? "Kayit Ol" : "Profilini Tamamla"}
            </h1>
            <p className="text-muted-foreground text-center text-sm mb-6 text-balance">
              {step === 1 
                ? "Hayalindeki universiteye bir adim daha yaklas" 
                : "Sana ozel oneriler icin bilgilerini gir"}
            </p>

            <form onSubmit={step === 2 ? handleSubmit : (e) => { e.preventDefault(); handleNextStep(); }}>
              {/* Server Error Alert */}
              {serverError && (
                <div className="flex items-start gap-3 p-4 mb-4 rounded-2xl bg-destructive/10 border border-destructive/30">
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

              {step === 1 ? (
                <div className="space-y-4">
                  {/* Username */}
                  <div>
                    <div className="relative">
                      <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${fieldErrors.username ? "text-destructive" : "text-muted-foreground"}`}>
                        <User className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        placeholder="Kullanici adi"
                        value={formData.username}
                        onChange={(e) => handleChange("username", e.target.value)}
                        className={`w-full h-14 pl-12 pr-4 bg-background/50 border-2 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none transition-all ${
                          fieldErrors.username 
                            ? "border-destructive focus:border-destructive focus:shadow-lg focus:shadow-destructive/20" 
                            : "border-border focus:border-neon-green focus:shadow-lg focus:shadow-neon-green/20"
                        }`}
                      />
                    </div>
                    {fieldErrors.username && (
                      <p className="mt-1.5 ml-4 text-xs text-destructive flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {fieldErrors.username}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <div className="relative">
                      <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${fieldErrors.email ? "text-destructive" : "text-muted-foreground"}`}>
                        <Mail className="w-5 h-5" />
                      </div>
                      <input
                        type="email"
                        placeholder="E-posta adresi"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className={`w-full h-14 pl-12 pr-4 bg-background/50 border-2 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none transition-all ${
                          fieldErrors.email 
                            ? "border-destructive focus:border-destructive focus:shadow-lg focus:shadow-destructive/20" 
                            : "border-border focus:border-neon-green focus:shadow-lg focus:shadow-neon-green/20"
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

                  {/* Password */}
                  <div>
                    <div className="relative">
                      <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${fieldErrors.password ? "text-destructive" : "text-muted-foreground"}`}>
                        <Lock className="w-5 h-5" />
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Sifre"
                        value={formData.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        className={`w-full h-14 pl-12 pr-14 bg-background/50 border-2 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none transition-all ${
                          fieldErrors.password 
                            ? "border-destructive focus:border-destructive focus:shadow-lg focus:shadow-destructive/20" 
                            : "border-border focus:border-neon-green focus:shadow-lg focus:shadow-neon-green/20"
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

                  {/* Confirm Password */}
                  <div>
                    <div className="relative">
                      <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${fieldErrors.confirmPassword ? "text-destructive" : "text-muted-foreground"}`}>
                        <Lock className="w-5 h-5" />
                      </div>
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Sifre tekrar"
                        value={formData.confirmPassword}
                        onChange={(e) => handleChange("confirmPassword", e.target.value)}
                        className={`w-full h-14 pl-12 pr-14 bg-background/50 border-2 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none transition-all ${
                          fieldErrors.confirmPassword 
                            ? "border-destructive focus:border-destructive focus:shadow-lg focus:shadow-destructive/20" 
                            : "border-border focus:border-neon-green focus:shadow-lg focus:shadow-neon-green/20"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {fieldErrors.confirmPassword && (
                      <p className="mt-1.5 ml-4 text-xs text-destructive flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {fieldErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Grade Dropdown */}
                  <div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowGradeDropdown(!showGradeDropdown)}
                        className={`w-full h-14 px-4 bg-background/50 border-2 rounded-full text-left flex items-center justify-between focus:outline-none transition-all ${
                          fieldErrors.grade 
                            ? "border-destructive focus:border-destructive" 
                            : "border-border focus:border-neon-green"
                        }`}
                      >
                        <span className={formData.grade ? "text-foreground" : "text-muted-foreground"}>
                          {formData.grade ? gradeOptions.find(g => g.id === formData.grade)?.label : "Sinif seviyesi sec"}
                        </span>
                        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${showGradeDropdown ? "rotate-180" : ""}`} />
                      </button>
                      {showGradeDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl overflow-hidden shadow-xl z-10">
                          {gradeOptions.map((option) => (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => {
                                handleChange("grade", option.id)
                                setShowGradeDropdown(false)
                              }}
                              className="w-full px-4 py-3 text-left text-foreground hover:bg-muted/50 flex items-center justify-between transition-colors"
                            >
                              {option.label}
                              {formData.grade === option.id && <Check className="w-4 h-4 text-neon-green" />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {fieldErrors.grade && (
                      <p className="mt-1.5 ml-4 text-xs text-destructive flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {fieldErrors.grade}
                      </p>
                    )}
                  </div>

                  {/* Score Type Dropdown */}
                  <div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowScoreDropdown(!showScoreDropdown)}
                        className={`w-full h-14 px-4 bg-background/50 border-2 rounded-full text-left flex items-center justify-between focus:outline-none transition-all ${
                          fieldErrors.scoreType 
                            ? "border-destructive focus:border-destructive" 
                            : "border-border focus:border-neon-green"
                        }`}
                      >
                        <span className={formData.scoreType ? "text-foreground" : "text-muted-foreground"}>
                          {formData.scoreType ? scoreTypes.find(s => s.id === formData.scoreType)?.label : "Hedef puan turu sec"}
                        </span>
                        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${showScoreDropdown ? "rotate-180" : ""}`} />
                      </button>
                      {showScoreDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl overflow-hidden shadow-xl z-10">
                          {scoreTypes.map((option) => (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => {
                                handleChange("scoreType", option.id)
                                setShowScoreDropdown(false)
                              }}
                              className="w-full px-4 py-3 text-left text-foreground hover:bg-muted/50 flex items-center justify-between transition-colors"
                            >
                              {option.label}
                              {formData.scoreType === option.id && <Check className="w-4 h-4 text-neon-green" />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {fieldErrors.scoreType && (
                      <p className="mt-1.5 ml-4 text-xs text-destructive flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {fieldErrors.scoreType}
                      </p>
                    )}
                  </div>

                  {/* Score Type Chips Preview */}
                  {formData.scoreType && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {scoreTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => handleChange("scoreType", type.id)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            formData.scoreType === type.id
                              ? "bg-neon-green/20 text-neon-green border border-neon-green/50"
                              : "bg-muted/50 text-muted-foreground border border-transparent hover:border-border"
                          }`}
                        >
                          {type.id.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={step === 1 ? !isStep1Valid : !isStep2Valid || isLoading}
                className="relative w-full h-14 mt-6 bg-neon-green text-background font-bold text-lg rounded-full overflow-hidden transition-all hover:shadow-lg hover:shadow-neon-green/30 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    <span>Olusturuluyor...</span>
                  </div>
                ) : step === 1 ? (
                  "Devam Et"
                ) : (
                  "Hesabimi Olustur"
                )}
              </button>

              {/* Back button for step 2 */}
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full h-12 mt-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  Geri Don
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Login Link */}
        <p className="mt-6 text-muted-foreground text-sm text-center">
          Zaten hesabin var mi?{" "}
          <Link href="/login" className="text-neon-blue font-semibold hover:text-neon-blue/80 transition-colors">
            Giris Yap
          </Link>
        </p>
      </div>
    </main>
  )
}
