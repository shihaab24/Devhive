import React from "react";

/**
 * EditorToolbar component.
 * Displays editor details, active room ID, language, and theme status above the editor.
 */
export default function EditorToolbar({ roomId, isDark = true }) {
  return (
    <header className="h-[48px] bg-[#0f0f17] border-b border-white/6 px-4 flex items-center justify-between select-none shrink-0">
      {/* File name pill */}
      <div className="flex items-center">
        <span className="text-slate-300 bg-white/6 py-1 px-2.5 rounded-md text-[13px] font-mono leading-none border border-white/5">
          main.js
        </span>
      </div>

      {/* Subtle Room indicator */}
      <div className="text-slate-500 text-[13px] font-mono tracking-wide sm:block hidden">
        Room: {roomId}
      </div>

      {/* Settings status indicator */}
      <div className="flex items-center gap-2 text-slate-500 text-[12px] font-medium font-mono">
        <span>JavaScript</span>
        <span className="text-slate-700">|</span>
        <span>{isDark ? "Dark" : "Light"}</span>
      </div>
    </header>
  );
}
