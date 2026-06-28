import React from "react";
import { Moon, Sun } from "../ui/Icons";

/**
 * ThemeToggle component.
 * Toggles the Monaco Editor theme between dark and light modes.
 * Displays a full row with a toggle switch on desktop, collapses to a simple button on tablet.
 */
export default function ThemeToggle({ value = true, onChange }) {
  const handleToggle = () => {
    if (onChange) {
      onChange(!value);
    }
  };

  const CurrentIcon = value ? Moon : Sun;

  return (
    <div className="w-full shrink-0">
      {/* Desktop view: Label + Switch Row */}
      <div className="lg:flex hidden items-center justify-between w-full select-none py-1.5">
        <div className="flex items-center gap-2.5 text-slate-400">
          <CurrentIcon className="w-4 h-4 text-slate-500" />
          <span className="text-[13px] font-medium leading-none">Dark mode</span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={value}
          aria-label="Toggle theme"
          onClick={handleToggle}
          className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer ${
            value ? "bg-indigo-600" : "bg-slate-700"
          }`}
        >
          <div
            className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 transform ${
              value ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Tablet view: Icon Only Button */}
      <div className="lg:hidden flex justify-center w-full py-1.5">
        <button
          type="button"
          onClick={handleToggle}
          title={value ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/[0.04] transition-all duration-150 outline-none focus-visible:ring-1 focus-visible:ring-indigo-500"
        >
          {value ? (
            <Sun className="w-4 h-4 transition-global text-indigo-400" />
          ) : (
            <Moon className="w-4 h-4 transition-global" />
          )}
        </button>
      </div>
    </div>
  );
}
