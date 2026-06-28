import React, { useState } from "react";
import { Copy, Check } from "./Icons";
import { copyToClipboard } from "../../utils/clipboard";

/**
 * RoomIdField component.
 * Renders a read-only input containing the generated Room ID with an inline Copy button.
 */
export const RoomIdField = ({ value, readonly = true, copyable = true }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyable || !value) return;
    const success = await copyToClipboard(value);
    if (success) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col w-full mb-6">
      <span className="text-slate-400 text-[13px] font-medium mb-2 select-none">
        Room ID
      </span>
      <div className="relative w-full flex items-center">
        <input
          type="text"
          value={value}
          readOnly={readonly}
          className="w-full bg-white/4 rounded-lg py-2.5 pl-3.5 pr-12 text-slate-200 font-mono text-[15px] border border-white/10 outline-none select-all"
        />
        {copyable && (
          <button
            type="button"
            onClick={handleCopy}
            title={copied ? "Copied!" : "Copy Room ID"}
            aria-label="Copy Room ID"
            className="absolute right-3.5 p-1.5 rounded text-slate-500 hover:text-slate-300 active:scale-90 transition-all duration-150 outline-none focus-visible:ring-1 focus-visible:ring-indigo-500"
          >
            {copied ? (
              <Check className="w-4 h-4 text-indigo-400 transition-global" />
            ) : (
              <Copy className="w-4 h-4 transition-global" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};
