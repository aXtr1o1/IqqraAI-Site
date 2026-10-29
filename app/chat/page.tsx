"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ChatPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen w-full bg-obsidian text-text-primary flex flex-col justify-between overflow-x-hidden">
      {/* Ambient background glow effects matching Login */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gold/10 blur-[130px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[500px] h-[350px] bg-gold-dark/5 blur-[120px] rounded-full"
      />

      {/* Top Header Bar matching Login */}
      <header className="relative z-10 w-full border-b border-border/60 bg-carbon/60 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group transition-opacity hover:opacity-90">
          <span className="gold-text text-xl font-bold tracking-tight">IQQRA</span>
          <span className="text-text-primary text-xl font-light">AI</span>
          <span className="hidden sm:inline-block h-3 w-px bg-border ml-2 mr-2" />
          <span className="hidden sm:inline-block font-mono text-[11px] text-text-muted uppercase tracking-widest">
            Conversational Intelligence
          </span>
        </Link>

        {/*
        <button
          onClick={() => {
            router.push("/upload");
            window.location.href = "/upload";
          }}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-text-secondary hover:text-gold transition-colors py-1.5 px-3 rounded-md hover:bg-surface cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Sources
        </button>
        */}
      </header>

      {/* Main Container with Centered Under Development Hero Card (Only Popup) */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-lg">
          <div className="relative rounded-2xl border border-border-gold bg-surface/85 p-7 sm:p-9 backdrop-blur-2xl shadow-2xl shadow-black/80 gold-glow">
            {/* Header with Pulse Beacon */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-gold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
                </span>
                IQQRA AI
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                Chat <span className="gold-text">Under Development</span>
              </h1>

              {/* Action Button */}
              <div className="mt-7 flex w-full">
                <button
                  type="button"
                  onClick={() => {
                    router.push("/upload");
                    window.location.href = "/upload";
                  }}
                  className="w-full rounded-xl gold-gradient-bg py-3.5 px-4 text-sm font-semibold text-obsidian text-center shadow-lg shadow-gold/20 hover:brightness-110 active:scale-[0.99] transition-all font-mono tracking-wide cursor-pointer"
                >
                  ← Return to Sources
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="relative z-10 w-full border-t border-border/40 py-4 px-6 text-center text-xs text-text-muted">
        © 2026 IQQRA AI. All rights reserved.
      </footer>
    </div>
  );
}
