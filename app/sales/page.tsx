"use client"

import { useState } from "react"

export default function SalesPage() {
  const [animate, setAnimate] = useState(false)
  return (
    <main className={`page-shell bg-sales ${animate ? "lift" : ""}`}>
      <header className="page-head">
        <h1 className="title">Chandru Grocery — Sales</h1>
        <button
          className="cta"
          onClick={() => {
            setAnimate(true)
            setTimeout(() => setAnimate(false), 600)
          }}
        >
          Record Sale
        </button>
      </header>
      <style jsx>{`
        .page-shell { min-height: 100dvh; padding: 24px; color: var(--foreground); position: relative; isolation: isolate; }
        .bg-sales::before {
          content: ""; position: fixed; inset: 0; z-index: -1;
          background:
            radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,0.45), rgba(0,0,0,0.86)),
            url('/images/lentils-pastel.jpg');
          background-size: cover; background-position: center;
          animation: slow-pan 24s ease-in-out infinite alternate;
        }
        .page-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .title { font-weight: 800; letter-spacing: .3px; }
        .cta { padding: 8px 14px; border-radius: 999px; background: var(--primary); color: black; font-weight: 700; transition: transform 200ms ease, filter 200ms ease; }
        .cta:hover { transform: translateY(-1px) scale(1.02); filter: brightness(1.05); }
        .lift { animation: lift 600ms ease; }
        @keyframes slow-pan { 0% { transform: scale(1.06); } 100% { transform: scale(1.12) translateY(-1%); } }
        @keyframes lift { 0% { transform: translateY(0) } 50% { transform: translateY(-3px) } 100% { transform: translateY(0) } }
      `}</style>
    </main>
  )
}
