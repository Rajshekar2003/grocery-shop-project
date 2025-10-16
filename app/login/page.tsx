"use client"

import LoginForm from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <main className="min-h-dvh grid place-items-center p-6 login-bg">
      <div className="w-full max-w-2xl mx-auto grid gap-6 text-center">
        <div className="brand">
          <h1 className="font-semibold tracking-tight text-balance text-foreground font-serif text-4xl">
            <span className="brand-accent font-bold tracking-wider text-popover mx-0 shadow-xl">{"Chandru  Shop"}     </span>
          </h1>
          <p className="text-sm text-muted-foreground">{""}</p>
        </div>

        <div className="popup-door">
          <div className="popup-inner">
            <LoginForm />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-accent {
          0% { opacity: .6; transform: scaleX(.9); }
          100% { opacity: 1; transform: scaleX(1); }
        }
        @keyframes kenburns-slow {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.08); }
        }
        @keyframes float-soft {
          from { transform: translateY(0) }
          to { transform: translateY(-6px) }
        }

        /* Door-opening popup animation */
        @keyframes door-open {
          0% {
            opacity: 0;
            transform: perspective(1000px) rotateY(-12deg) translateY(10px) scale(0.98);
            transform-origin: left center;
            filter: saturate(0.9) brightness(0.9);
          }
          100% {
            opacity: 1;
            transform: perspective(1000px) rotateY(0deg) translateY(0) scale(1);
            transform-origin: left center;
            filter: saturate(1) brightness(1);
          }
        }

        .brand { animation: fade-in-up 500ms ease-out both; }
        .brand-accent {
          position: relative;
          display: inline-block;
          color: var(--primary);
        }
        .brand-accent::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: -6px;
          height: 3px; background: currentColor; border-radius: 9999px;
          animation: pulse-accent 1800ms ease-in-out infinite alternate;
        }

        .login-bg { position: relative; isolation: isolate; overflow: hidden; }
        .login-bg::before {
          content: ""; position: absolute; inset: 0; z-index: -2;
          /* storefront background from your provided image */
          background-image:
            linear-gradient(to bottom, rgba(0,0,0,0.58), rgba(0,0,0,0.46)),
            url('/images/store-2.jpg');
          background-repeat: no-repeat, no-repeat;
          background-size: cover, cover;
          background-position: center, center;
          filter: saturate(1.05) contrast(1.06);
          transform-origin: center;
          animation: kenburns-slow 24s ease-in-out infinite alternate;
        }
        .login-bg::after {
          content: ""; position: absolute; inset: 0; z-index: -1;
          background: radial-gradient(120% 60% at 50% 20%, transparent 0%, rgba(0,0,0,0.28) 60%, rgba(0,0,0,0.46) 100%);
          animation: float-soft 4s ease-in-out infinite alternate;
        }

        /* Click zoom feedback for interactive elements (scoped to login page) */
        .login-bg :global(button),
        .login-bg :global(a),
        .login-bg :global([role="button"]) {
          transition: transform 120ms cubic-bezier(.2,.7,.3,1), filter 120ms ease;
          will-change: transform;
        }
        .login-bg :global(button:active),
        .login-bg :global(a:active),
        .login-bg :global([role="button"]:active) {
          transform: scale(0.97);
          filter: brightness(0.96);
        }

        /* Popup shell with subtle spice texture background */
        .popup-door {
          position: relative;
          padding: 10px;
          border-radius: 16px;
          background: rgba(17, 17, 17, 0.55);
          backdrop-filter: blur(6px);
          animation: door-open 560ms cubic-bezier(.2,.7,.3,1);
          box-shadow:
            0 10px 30px rgba(0,0,0,0.35),
            inset 0 0 0 1px rgba(255,255,255,0.05);
        }
        .popup-door::before {
          content: "";
          position: absolute; inset: 0; z-index: -1;
          opacity: 0.09; border-radius: 16px;
          background-image: url('/images/store-1.jpg');
          background-size: cover; background-position: center;
          filter: grayscale(0.2) saturate(0.9) contrast(1);
        }
        .popup-inner {
          border-radius: 12px;
          background: rgba(20, 20, 20, 0.6);
          padding: 12px;
        }
      `}</style>
    </main>
  )
}
