"use client"

import { useState } from "react"

export default function ReportsPage() {
  const [glow, setGlow] = useState(false)
  return (
    <main className="page-shell bg-reports">
      <header className="page-head">
        <h1 className="title">Chandru Grocery — Reports</h1>
        <button
          className={`cta ${glow ? "glow" : ""}`}
          onClick={() => {
            setGlow(true)
            setTimeout(() => setGlow(false), 800)
          }}
        >
          Refresh Overview
        </button>
      </header>

      <section className="grid">
        <div className="card">Category Sales</div>
        <div className="card">Brand Sales</div>
        <div className="card">Top Movers</div>
        <div className="card">Profit Snapshot</div>
      </section>

      <style jsx>{`
        .page-shell { min-height: 100dvh; padding: 24px; color: var(--foreground); position: relative; isolation: isolate; }
        .bg-reports::before {
          content: ""; position: fixed; inset: 0; z-index: -1;
          background:
            radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,0.5), rgba(0,0,0,0.92)),
            url('/images/product-grid.jpg');
          background-size: cover; background-position: center;
          animation: slow-pan 30s ease-in-out infinite alternate;
        }
        .page-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
        .title { font-weight: 800; letter-spacing: .3px; }
        .cta { padding: 8px 14px; border-radius: 999px; background: var(--primary); color: black; font-weight: 700; transition: transform 200ms ease, filter 200ms ease; }
        .cta:hover { transform: translateY(-1px) scale(1.02); filter: brightness(1.06); }
        .cta.glow { box-shadow: 0 0 0 10px color-mix(in oklab, var(--primary) 15%, transparent), 0 0 0 20px color-mix(in oklab, var(--primary) 8%, transparent); }

        .grid { margin-top: 20px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .card {
          background: hsl(0 0% 0% / 0.35);
          border: 1px solid hsl(0 0% 100% / 0.06);
          border-radius: 16px;
          padding: 16px;
          backdrop-filter: blur(6px);
          transition: transform 200ms ease, box-shadow 300ms ease, border-color 200ms ease;
        }
        .card:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.25); border-color: color-mix(in oklab, var(--primary) 45%, transparent); }
        @keyframes slow-pan { 0% { transform: scale(1.05); } 100% { transform: scale(1.12) translateY(-1%); } }
      `}</style>
    </main>
  )
}
