"use client";

import { useEffect, useState } from "react";
import { Compass } from "lucide-react";

export default function WelcomeOverlay() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = setTimeout(() => setLeaving(true), 1800);
    const hideTimer = setTimeout(() => setVisible(false), 2300);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      onClick={() => setLeaving(true)}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1020] transition-opacity duration-500 ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center px-6">
        <div
          className="w-16 h-16 rounded-2xl bg-white mx-auto mb-6 flex items-center justify-center"
          style={{ animation: "welcome-pop 0.6s cubic-bezier(0.34,1.56,0.64,1) both" }}
        >
          <Compass className="w-8 h-8 text-[#141A2E]" />
        </div>
        <h1
          className="font-display text-3xl md:text-4xl font-semibold text-white mb-2"
          style={{ animation: "welcome-rise 0.6s ease-out 0.15s both" }}
        >
          Xush kelibsiz
        </h1>
        <p
          className="text-white/50 text-sm"
          style={{ animation: "welcome-rise 0.6s ease-out 0.3s both" }}
        >
          EduFinder AI — o'zingizga mos o'quv markazini toping
        </p>
      </div>

      <style>{`
        @keyframes welcome-pop {
          0% { transform: scale(0.4); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes welcome-rise {
          0% { transform: translateY(14px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
