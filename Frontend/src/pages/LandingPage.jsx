import React from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/ui/Navbar";
import { Button } from "../components/ui/Button";
import { Plus, LogIn } from "../components/ui/Icons";

/**
 * LandingPage Page component.
 * Route: "/"
 */
export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col relative overflow-hidden">
      {/* Background dot-grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      {/* Subtle top-center ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-indigo-500/5 blur-[120px] pointer-events-none rounded-full" />

      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 pt-[120px] pb-16">
        <div className="max-w-[680px] w-full text-center flex flex-col items-center">
          {/* Badge Pill */}
          <div className="inline-flex items-center bg-indigo-500/12 border border-indigo-500/25 px-3 py-1 rounded-full mb-6">
            <span className="text-indigo-400 text-[11px] font-semibold tracking-wider uppercase">
              Real-time Collaboration
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-white text-4xl sm:text-[56px] font-bold tracking-tight leading-[1.1] flex flex-col gap-1 select-none">
            <span>Code Together.</span>
            <span>Build Faster.</span>
            <span className="text-indigo-400">Collaborate Instantly.</span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 text-slate-400 text-base sm:text-[18px] leading-relaxed max-w-[520px]">
            DevHive gives your team a shared code editor — no setup, no accounts,
            no friction. Just paste the link and start coding together.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-3 items-center justify-center w-full max-w-md">
            <Button
              variant="primary"
              icon={Plus}
              onClick={() => navigate("/create")}
              className="py-3.5 px-8 text-[15px] font-medium w-full sm:w-auto"
            >
              Create Room
            </Button>
            <Button
              variant="secondary"
              icon={LogIn}
              onClick={() => navigate("/join")}
              className="py-3.5 px-8 text-[15px] font-medium w-full sm:w-auto"
            >
              Join Room
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center border-t border-white/5 bg-[#0a0a0f]">
        <p className="text-slate-600 text-[13px] font-normal tracking-wide">
          Built for developers, by developers.
        </p>
      </footer>
    </div>
  );
}
