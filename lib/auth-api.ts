/**
 * Auth API Service
 *
 * This module provides all authentication-related API calls.
 * Replace the BASE_URL and endpoints with your actual backend service.
 *
 * All functions call your backend REST API and handle token management.
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api"

export interface AuthUser {
  id: string
  username: string
  nickname: string
  avatar: string
  email?: string
  phone?: string
  status: "online" | "offline" | "away"
  createdAt: string
}

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  password: string
  nickname: string
  email?: string
  phone?: string
}

export interface AuthResponse {
  success: boolean
  message?: string
  data?: {
    user: AuthUser
    token: string
    refreshToken?: string
    expiresIn?: number
  }
}

export interface RefreshResponse {
  success: boolean
  data?: {
    token: string
    refreshToken?: string
    expiresIn?: number
  }
}

// ============= Token Management =============

const TOKEN_KEY = "wechat_auth_token"
const REFRESH_TOKEN_KEY = "wechat_refresh_token"
const USER_KEY = "wechat_auth_user"

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(TOKEN_KEY)
}

export function getStoredRefreshToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function storeAuthData(token: string, user: AuthUser, refreshToken?: string) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
  if (refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
  }
}

export function clearAuthData() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

// ============= API Helpers =============

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getStoredToken()
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (response.status === 401) {
    // Token expired, try refresh
    const refreshed = await refreshTokenRequest()
    if (refreshed) {
      headers["Authorization"] = `Bearer ${getStoredToken()}`
      const retryResponse = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
      })
      return retryResponse.json()
    }
    // Refresh failed - clear auth and throw
    clearAuthData()
    throw new AuthError("Session expired. Please login again.", 401)
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new AuthError(
      errorData.message || `Request failed with status ${response.status}`,
      response.status,
    )
  }

  return response.json()
}

async function refreshTokenRequest(): Promise<boolean> {
  const refreshToken = getStoredRefreshToken()
  if (!refreshToken) return false

  try {
    const response = await fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    })

    if (!response.ok) return false

    const data: RefreshResponse = await response.json()
    if (data.success && data.data) {
      localStorage.setItem(TOKEN_KEY, data.data.token)
      if (data.data.refreshToken) {
        localStorage.setItem(REFRESH_TOKEN_KEY, data.data.refreshToken)
      }
      return true
    }
    return false
  } catch {
    return false
  }
}

export class AuthError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = "AuthError"
    this.status = status
  }
}

// ============= Auth API Methods =============

/**
 * Login with username and password
 */
export async function loginApi(data: LoginRequest): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

/**
 * Register a new account
 */
export async function registerApi(data: RegisterRequest): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

/**
 * Logout and invalidate current session
 */
export async function logoutApi(): Promise<void> {
  try {
    await apiRequest("/auth/logout", { method: "POST" })
  } catch {
    // Silently fail - we'll clear local data anyway
  }
  clearAuthData()
}

/**
 * Get current user profile
 */
export async function getCurrentUserApi(): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/auth/me", { method: "GET" })
}

/**
 * Update user profile
 */
export async function updateProfileApi(
  data: Partial<Pick<AuthUser, "nickname" | "avatar" | "email" | "phone">>,
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/auth/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  })
}

// ============= Demo Mode =============
// For frontend preview without a real backend.
// Remove this section and the demo functions once your backend is connected.

const DEMO_USERS: Record<string, { password: string; user: AuthUser }> = {
  demo: {
    password: "demo123",
    user: {
      id: "me",
      username: "demo",
      nickname: "Demo User",
      avatar: "/avatars/me.jpg",
      email: "demo@wechat.com",
      phone: "138-0000-0000",
      status: "online",
      createdAt: "2024-01-01T00:00:00Z",
    },
  },
  alice: {
    password: "alice123",
    user: {
      id: "u1",
      username: "alice",
      nickname: "Alice Wang",
      avatar: "/avatars/alice.jpg",
      email: "alice@wechat.com",
      status: "online",
      createdAt: "2024-02-15T00:00:00Z",
    },
  },
}

// Simulated registered users store (in-memory for demo)
const registeredUsers: Record<string, { password: string; user: AuthUser }> = {
  ...DEMO_USERS,
}

function generateDemoToken(): string {
  return `demo_token_${Date.now()}_${Math.random().toString(36).slice(2)}`
}

export async function demoLogin(data: LoginRequest): Promise<AuthResponse> {
  await new Promise((r) => setTimeout(r, 800)) // Simulate network delay

  const userEntry = registeredUsers[data.username]
  if (!userEntry) {
    return { success: false, message: "User not found" }
  }
  if (userEntry.password !== data.password) {
    return { success: false, message: "Incorrect password" }
  }

  const token = generateDemoToken()
  const refreshToken = generateDemoToken()
  storeAuthData(token, userEntry.user, refreshToken)

  return {
    success: true,
    data: {
      user: userEntry.user,
      token,
      refreshToken,
      expiresIn: 3600,
    },
  }
}

export async function demoRegister(data: RegisterRequest): Promise<AuthResponse> {
  await new Promise((r) => setTimeout(r, 1000)) // Simulate network delay

  if (registeredUsers[data.username]) {
    return { success: false, message: "Username already taken" }
  }

  const newUser: AuthUser = {
    id: `user_${Date.now()}`,
    username: data.username,
    nickname: data.nickname,
    avatar: "/avatars/me.jpg",
    email: data.email,
    phone: data.phone,
    status: "online",
    createdAt: new Date().toISOString(),
  }

  registeredUsers[data.username] = { password: data.password, user: newUser }

  const token = generateDemoToken()
  const refreshToken = generateDemoToken()
  storeAuthData(token, newUser, refreshToken)

  return {
    success: true,
    data: {
      user: newUser,
      token,
      refreshToken,
      expiresIn: 3600,
    },
  }
}

export async function demoLogout(): Promise<void> {
  await new Promise((r) => setTimeout(r, 300))
  clearAuthData()
}
