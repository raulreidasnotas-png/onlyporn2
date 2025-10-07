"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useSession, signIn as nextAuthSignIn, signOut as nextAuthSignOut } from "next-auth/react"

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  provider: "email" | "google" | "github"
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signUp: (name: string, email: string, password: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signInWithProvider: (provider: "google" | "github") => Promise<void>
  signOut: () => void
  updateUser: (updatedUser: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    console.log("[v0] Auth status:", status, "Session:", session)

    if (status === "loading") {
      setIsLoading(true)
      return
    }

    if (session?.user) {
      // User logged in with Google OAuth via NextAuth
      const googleUser: User = {
        id: session.user.id || Math.random().toString(36).substr(2, 9),
        name: session.user.name || "Google User",
        email: session.user.email || "",
        avatar: session.user.image || undefined,
        provider: "google",
        createdAt: new Date().toISOString(),
      }
      console.log("[v0] Setting Google user:", googleUser)
      setUser(googleUser)
      setIsLoading(false)
    } else {
      // Check localStorage for email/password users
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        console.log("[v0] Found stored user in localStorage")
        setUser(JSON.parse(storedUser))
      }
      setIsLoading(false)
    }
  }, [session, status])

  const signUp = async (name: string, email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]")
    const userExists = existingUsers.find((u: any) => u.email === email)

    if (userExists) {
      throw new Error("User with this email already exists")
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      provider: "email",
      createdAt: new Date().toISOString(),
    }

    const users = [...existingUsers, { ...newUser, password }]
    localStorage.setItem("users", JSON.stringify(users))

    localStorage.setItem("user", JSON.stringify(newUser))
    setUser(newUser)

    router.push("/")
  }

  const signIn = async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const foundUser = users.find((u: any) => u.email === email && u.password === password)

    if (!foundUser) {
      throw new Error("Invalid email or password")
    }

    const { password: _, ...userWithoutPassword } = foundUser
    const authenticatedUser: User = userWithoutPassword

    localStorage.setItem("user", JSON.stringify(authenticatedUser))
    setUser(authenticatedUser)

    router.push("/")
  }

  const signInWithProvider = async (provider: "google" | "github") => {
    console.log("[v0] Attempting to sign in with provider:", provider)

    if (provider === "google") {
      try {
        const result = await nextAuthSignIn("google", {
          callbackUrl: "/",
          redirect: true,
        })
        console.log("[v0] Google sign in result:", result)

        if (result?.error) {
          console.error("[v0] Google sign in error:", result.error)
          throw new Error(result.error)
        }
      } catch (error) {
        console.error("[v0] Error during Google sign in:", error)
        throw error
      }
    } else {
      // GitHub still uses mock for now
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: "GitHub User",
        email: "user@github.com",
        avatar: "https://github.com/identicons/default.png",
        provider: "github",
        createdAt: new Date().toISOString(),
      }

      localStorage.setItem("user", JSON.stringify(mockUser))
      setUser(mockUser)
      router.push("/")
    }
  }

  const signOut = () => {
    if (user?.provider === "google") {
      nextAuthSignOut({ callbackUrl: "/" })
    }
    localStorage.removeItem("user")
    setUser(null)
    router.push("/")
  }

  const updateUser = (updatedUser: User) => {
    localStorage.setItem("user", JSON.stringify(updatedUser))

    if (updatedUser.provider === "email") {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const updatedUsers = users.map((u: any) =>
        u.id === updatedUser.id ? { ...u, name: updatedUser.name, email: updatedUser.email } : u,
      )
      localStorage.setItem("users", JSON.stringify(updatedUsers))
    }

    setUser(updatedUser)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signUp, signIn, signInWithProvider, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
