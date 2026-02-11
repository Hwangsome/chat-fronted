"use client"

import React, { useState } from "react"
import Image from "next/image"
import {
  Eye,
  EyeOff,
  User,
  Lock,
  Mail,
  Phone,
  ArrowRight,
  MessageCircle,
  Loader2,
  AlertCircle,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "./auth-provider"

type AuthMode = "login" | "register"

export function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("login")
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  // Form fields
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [nickname, setNickname] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  const { login, register } = useAuth()

  const resetForm = () => {
    setUsername("")
    setPassword("")
    setNickname("")
    setEmail("")
    setPhone("")
    setError("")
    setShowPassword(false)
  }

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode)
    resetForm()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Basic validation
    if (!username.trim()) {
      setError("Please enter your username")
      return
    }
    if (!password.trim()) {
      setError("Please enter your password")
      return
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }
    if (mode === "register" && !nickname.trim()) {
      setError("Please enter your nickname")
      return
    }

    setIsSubmitting(true)

    try {
      let result: { success: boolean; message?: string }

      if (mode === "login") {
        result = await login({ username: username.trim(), password })
      } else {
        result = await register({
          username: username.trim(),
          password,
          nickname: nickname.trim(),
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
        })
      }

      if (!result.success) {
        setError(result.message || "Operation failed")
      }
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-dvh bg-background">
      {/* Left side - decorative (hidden on mobile) */}
      <div className="relative hidden flex-1 overflow-hidden lg:flex">
        <Image
          src="/images/auth-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        {/* Overlay content */}
        <div className="relative z-10 flex flex-col justify-between p-12">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-card/90 shadow-lg backdrop-blur-sm">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold text-card-foreground drop-shadow-sm">
              WeChat
            </span>
          </div>
          <div className="max-w-md">
            <h1 className="text-balance text-4xl font-bold leading-tight text-card-foreground drop-shadow-sm">
              Connect with everyone, anywhere.
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-card-foreground/80 drop-shadow-sm">
              Experience seamless group messaging, file sharing, and real-time collaboration with the people who matter most.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <Stat value="10M+" label="Users" />
              <div className="h-8 w-px bg-card-foreground/20" />
              <Stat value="50M+" label="Messages/day" />
              <div className="h-8 w-px bg-card-foreground/20" />
              <Stat value="99.9%" label="Uptime" />
            </div>
          </div>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-8 lg:w-[520px] lg:flex-shrink-0 xl:w-[560px]">
        {/* Mobile logo */}
        <div className="mb-8 flex items-center gap-3 lg:hidden">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/25">
            <MessageCircle className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">WeChat</span>
        </div>

        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {mode === "login" ? "Welcome back" : "Create account"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {mode === "login"
                ? "Sign in to continue to your conversations"
                : "Join WeChat and start connecting with friends"}
            </p>
          </div>

          {/* Mode switcher tabs */}
          <div className="mb-6 flex rounded-2xl bg-muted p-1">
            <button
              onClick={() => switchMode("login")}
              className={cn(
                "flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all",
                mode === "login"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Sign In
            </button>
            <button
              onClick={() => switchMode("register")}
              className={cn(
                "flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all",
                mode === "register"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Sign Up
            </button>
          </div>

          {/* Error message */}
          {error && (
            <div className="animate-scale-in mb-4 flex items-center gap-2 rounded-xl bg-destructive/10 px-4 py-3">
              <AlertCircle className="h-4 w-4 flex-shrink-0 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <InputField
              icon={<User className="h-4 w-4" />}
              type="text"
              placeholder="Username"
              value={username}
              onChange={setUsername}
              disabled={isSubmitting}
              autoFocus
            />

            {/* Nickname (register only) */}
            {mode === "register" && (
              <div className="animate-slide-up">
                <InputField
                  icon={<Sparkles className="h-4 w-4" />}
                  type="text"
                  placeholder="Nickname"
                  value={nickname}
                  onChange={setNickname}
                  disabled={isSubmitting}
                />
              </div>
            )}

            {/* Password */}
            <div className="relative">
              <InputField
                icon={<Lock className="h-4 w-4" />}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={setPassword}
                disabled={isSubmitting}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Email (register only) */}
            {mode === "register" && (
              <div className="animate-slide-up">
                <InputField
                  icon={<Mail className="h-4 w-4" />}
                  type="email"
                  placeholder="Email (optional)"
                  value={email}
                  onChange={setEmail}
                  disabled={isSubmitting}
                />
              </div>
            )}

            {/* Phone (register only) */}
            {mode === "register" && (
              <div className="animate-slide-up">
                <InputField
                  icon={<Phone className="h-4 w-4" />}
                  type="tel"
                  placeholder="Phone (optional)"
                  value={phone}
                  onChange={setPhone}
                  disabled={isSubmitting}
                />
              </div>
            )}

            {/* Forgot password link (login only) */}
            {mode === "login" && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all active:scale-[0.99]",
                isSubmitting
                  ? "cursor-not-allowed bg-primary/70 text-primary-foreground"
                  : "bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-90",
              )}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {mode === "login" ? "Signing in..." : "Creating account..."}
                </>
              ) : (
                <>
                  {mode === "login" ? "Sign In" : "Create Account"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 rounded-2xl border border-border bg-muted/50 p-4">
            <p className="mb-1 text-xs font-semibold text-foreground">
              Demo Credentials
            </p>
            <p className="text-xs text-muted-foreground">
              Username: <code className="rounded bg-muted px-1 py-0.5 font-mono text-foreground">demo</code>
              {" / "}
              Password: <code className="rounded bg-muted px-1 py-0.5 font-mono text-foreground">demo123</code>
            </p>
            <p className="mt-1.5 text-[11px] text-muted-foreground/70">
              Or create a new account via Sign Up.
            </p>
          </div>

          {/* Footer */}
          <p className="mt-8 text-center text-xs text-muted-foreground">
            By continuing, you agree to our{" "}
            <button className="font-medium text-foreground hover:underline">
              Terms of Service
            </button>{" "}
            and{" "}
            <button className="font-medium text-foreground hover:underline">
              Privacy Policy
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

// ============= Sub-components =============

function InputField({
  icon,
  type,
  placeholder,
  value,
  onChange,
  disabled,
  autoFocus,
}: {
  icon: React.ReactNode
  type: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  disabled?: boolean
  autoFocus?: boolean
}) {
  return (
    <div className="group relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary">
        {icon}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        autoFocus={autoFocus}
        className={cn(
          "h-12 w-full rounded-2xl bg-muted pl-11 pr-4 text-sm text-foreground",
          "placeholder:text-muted-foreground/60",
          "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-card",
          "transition-all disabled:opacity-60",
        )}
      />
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-xl font-bold text-card-foreground drop-shadow-sm">{value}</p>
      <p className="text-xs text-card-foreground/70">{label}</p>
    </div>
  )
}
