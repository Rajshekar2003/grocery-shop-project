"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"

export default function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Mock auth: accept any non-empty email + password
    if (!email || !password) {
      setError("Please enter email and password")
      return
    }
    try {
      localStorage.setItem("auth_token", "demo-token")
      router.push("/dashboard")
    } catch (err) {
      setError("Login failed, please try again.")
    }
  }

  return (
    <>
      <div className="door-scene">
        <Card className="max-w-sm mx-auto login-card">
          <CardHeader>
            {/* Brand name visible inside the login form */}
            <CardTitle className="text-balance font-serif">Welcome to Chandru Grocery</CardTitle>
            <CardDescription>Use any email and password to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <label className="grid gap-2">
                <span className="sr-only">Email</span>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email"
                />
              </label>
              <label className="grid gap-2">
                <span className="sr-only">Password</span>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-label="Password"
                />
              </label>
              {error ? <p className="text-sm text-destructive">{error}</p> : null}
              {/* Subtle micro-interaction on the button */}
              <Button
                type="submit"
                className="w-full transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                Sign in
              </Button>
            </form>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">You can replace this with real auth later.</p>
          </CardFooter>
        </Card>
      </div>

      <style jsx>{`
        @keyframes pop-in {
          0% { opacity: 0; transform: translateY(10px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes door-open {
          0% { opacity: 0; transform: rotateY(20deg) translateY(10px) scale(0.98); }
          100% { opacity: 1; transform: rotateY(0deg) translateY(0) scale(1); }
        }
        @keyframes grain-pan {
          0% { background-position: 0% 0%; }
          100% { background-position: 8% 6%; }
        }
        .door-scene { perspective: 1000px; }
        .login-card {
          position: relative;
          transform-origin: left center;
          /* combine pop-in and door-open feel */
          animation: door-open 700ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
          will-change: transform, box-shadow;
          transition: transform 180ms ease, box-shadow 180ms ease;
          background: color-mix(in oklab, var(--card) 94%, black 0%);
          box-shadow: 0 8px 24px rgba(0,0,0,0.22);
        }
        .login-card:active { transform: translateY(-1px) scale(0.995); }
        .login-card::before {
          content: "";
          position: absolute; inset: 0; z-index: -1; border-radius: inherit;
          /* subtle animated texture from store-1 */
          background-image:
            linear-gradient(to bottom right, rgba(255,255,255,0.05), rgba(0,0,0,0.06)),
            url('/images/store-1.jpg');
          background-size: auto, cover;
          background-repeat: no-repeat, no-repeat;
          background-position: center;
          opacity: 0.12;
          filter: saturate(0.9) contrast(1.05) blur(0.2px);
          animation: grain-pan 14s ease-in-out infinite alternate;
          pointer-events: none;
        }
      `}</style>
    </>
  )
}
