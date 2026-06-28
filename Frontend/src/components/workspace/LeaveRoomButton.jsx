import React from "react";
import { LogOut } from "../ui/Icons";

/**
 * LeaveRoomButton component.
 * Action button to disconnect from workspace and return to Landing page.
 */
export default function LeaveRoomButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Leave Room"
      aria-label="Leave Room"
      className="w-full flex items-center justify-center gap-2 bg-transparent border border-red-500/30 text-red-400 hover:border-red-500 hover:bg-red-500/8 p-2.5 rounded-lg active:scale-98 transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 cursor-pointer select-none"
    >
      <LogOut className="w-4 h-4 shrink-0" />
      {/* Label is visible only on desktop */}
      <span className="lg:inline hidden text-[13px] font-semibold leading-none">
        Leave Room
      </span>
    </button>
  );
}
