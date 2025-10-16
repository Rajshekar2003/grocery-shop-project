"use client"

import { useState } from "react"

export default function PurchasesPage() {
  const [animate, setAnimate] = useState(false)
  return (
    <main className={`page-shell bg-purchases ${animate ? "tilt" : ""}`}>
      <header className="page-head">
        <h1 className="title">Chandru Grocery — Purchases</h1>
        <button
          className="cta"
          onClick={() => {
            setAnimate(true)
            setTimeout(() => setAnimate(false), 600)
          }}
        >
          Record Purchase
        </button>
      </header>
      <style jsx>{`
        .page-shell { min-height: 100dvh; padding: 24px; color: var(--foreground); position: relative; isolation: isolate; }
        .bg-purchases::before {
          content: ""; position: fixed; inset: 0; z-index: -1;
          background:
            radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,0.45), rgba(0,0,0,0.82)),
            url('/images/spice-stall.jpg');
          background-size: cover; background-position: center;
          animation: slow-pan 28s ease-in-out infinite alternate;
        }
        .page-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .title { font-weight: 800; letter-spacing: .3px; }
        .cta { padding: 8px 14px; border-radius: 999px; background: var(--primary); color: black; font-weight: 700; transition: transform 200ms ease, filter 200ms ease; }
        .cta:hover { transform: translateY(-1px) scale(1.02); filter: brightness(1.05); }
        .tilt { animation: tilt 600ms ease; }
        @keyframes slow-pan { 0% { transform: scale(1.06); } 100% { transform: scale(1.12) translateY(-1%); } }
        @keyframes tilt { 0% { transform: rotate(0deg) } 50% { transform: rotate(-0.4deg) } 100% { transform: rotate(0deg) } }
      `}</style>
    </main>
  )
}
