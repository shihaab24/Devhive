import React, { useState } from "react";
import { Copy, Check } from "../ui/Icons";
import { copyToClipboard } from "../../utils/clipboard";

/**
 * RoomInfo component.
 * Displays Room ID with copy functionality in the sidebar.
 */
export default function RoomInfo({ roomId }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!roomId) return;
    const success = await copyToClipboard(roomId);
    if (success) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <div className="p-4 border-b border-white/6 flex flex-col gap-2 shrink-0 md:block hidden">
      <span className="text-slate-600 text-[11px] font-semibold tracking-wider uppercase block">
        Room
      </span>
      <div className="flex items-center justify-between mt-1">
        <span className="text-slate-300 font-mono text-[13px] tracking-wide select-all">
          {roomId}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          title={copied ? "Copied!" : "Copy Room ID"}
          aria-label="Copy Room ID"
          className="p-1 rounded text-slate-500 hover:text-slate-300 active:scale-90 transition-all duration-150 outline-none focus-visible:ring-1 focus-visible:ring-indigo-500"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-indigo-400 transition-global" />
          ) : (
            <Copy className="w-3.5 h-3.5 transition-global" />
          )}
        </button>
      </div>
    </div>
  );
}
