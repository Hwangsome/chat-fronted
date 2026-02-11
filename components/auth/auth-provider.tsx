"use client"

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react"
import type { AuthUser, LoginRequest, RegisterRequest } from "@/lib/auth-api"
import {
  getStoredToken,
  getStoredUser,
  demoLogin,
  demoRegister,
  demoLogout,
  // When your backend is ready, swap these for:
  // loginApi, registerApi, logoutApi, getCurrentUserApi,
  // storeAuthData, clearAuthData,
} from "@/lib/auth-api"

interface AuthContextType {
  user: AuthUser | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (data: LoginRequest) => Promise<{ success: boolean; message?: string }>
  register: (data: RegisterRequest) => Promise<{ success: boolean; message?: string }>
  logout: () => Promise<void>
  updateUser: (user: AuthUser) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return ctx
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check for existing session on mount
  useEffect(() => {
    const token = getStoredToken()
    const storedUser = getStoredUser()

    if (token && storedUser) {
      setUser(storedUser)

      // Optionally verify token with backend:
      // getCurrentUserApi()
      //   .then(res => { if (res.success && res.data) setUser(res.data.user) })
      //   .catch(() => { clearAuthData(); setUser(null) })
    }
    setIsLoading(false)
  }, [])

  const login = useCallback(async (data: LoginRequest) => {
    try {
      // Use demoLogin for preview mode; swap for loginApi when backend is ready
      const response = await demoLogin(data)

      if (response.success && response.data) {
        setUser(response.data.user)
        return { success: true }
      }
      return { success: false, message: response.message || "Login failed" }
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : "Login failed",
      }
    }
  }, [])

  const register = useCallback(async (data: RegisterRequest) => {
    try {
      // Use demoRegister for preview mode; swap for registerApi when backend is ready
      const response = await demoRegister(data)

      if (response.success && response.data) {
        setUser(response.data.user)
        return { success: true }
      }
      return { success: false, message: response.message || "Registration failed" }
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : "Registration failed",
      }
    }
  }, [])

  const logout = useCallback(async () => {
    // Use demoLogout for preview mode; swap for logoutApi when backend is ready
    await demoLogout()
    setUser(null)
  }, [])

  const updateUser = useCallback((updatedUser: AuthUser) => {
    setUser(updatedUser)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
