import React from "react";
import ThemeToggle from "./ThemeToggle";
import LeaveRoomButton from "./LeaveRoomButton";

/**
 * SidebarActions component.
 * Layout wrapper at the bottom of the sidebar.
 */
export default function SidebarActions({ isDark = true, onThemeToggle, onLeave }) {
  return (
    <div className="p-4 border-t border-white/6 flex flex-col gap-3 shrink-0">
      <ThemeToggle value={isDark} onChange={onThemeToggle} />
      <LeaveRoomButton onClick={onLeave} />
    </div>
  );
}
