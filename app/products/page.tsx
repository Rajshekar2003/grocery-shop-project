"use client"

import { useState } from "react"

export default function ProductsPage() {
  const [animate, setAnimate] = useState(false)
  return (
    <main
      className={`page-shell bg-products ${animate ? "pulse" : ""}`}
      onClick={() => {
        setAnimate(true)
        setTimeout(() => setAnimate(false), 450)
      }}
    >
      <header className="page-head">
        <h1 className="title">Chandru Grocery — Products</h1>
        <button
          className="cta"
          onClick={() => {
            setAnimate(true)
            setTimeout(() => setAnimate(false), 600)
          }}
        >
          View Inventory
        </button>
      </header>
      <style jsx>{`
        .page-shell { min-height: 100dvh; padding: 24px; color: var(--foreground); position: relative; isolation: isolate; }
        .bg-products::before {
          content: ""; position: fixed; inset: 0; z-index: -1;
          background:
            radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,0.50), rgba(0,0,0,0.82)),
            url('/images/store-1.jpg'); /* provided image */
          background-size: cover; background-position: center;
          animation: slow-pan 28s ease-in-out infinite alternate;
        }
        .page-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .title { font-weight: 800; letter-spacing: .3px; }
        .cta { padding: 8px 14px; border-radius: 999px; background: var(--primary); color: black; font-weight: 700; transition: transform 180ms ease, filter 180ms ease; }
        .cta:hover { transform: translateY(-1px) scale(1.04); filter: brightness(1.06); }
        .cta:active { transform: translateY(0) scale(0.97); }
        .pulse { animation: pulse 450ms ease; }
        @keyframes slow-pan { 0% { transform: scale(1.06); } 100% { transform: scale(1.12) translateY(-1.5%); } }
        @keyframes pulse { 0% { transform: scale(1) } 50% { transform: scale(1.015) } 100% { transform: scale(1) } }
      `}</style>
    </main>
  )
}
