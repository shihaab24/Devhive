import React from "react";
import SidebarLogo from "./SidebarLogo";
import RoomInfo from "./RoomInfo";
import CollaboratorsList from "./CollaboratorsList";
import SidebarActions from "./SidebarActions";

/**
 * Workspace Sidebar Component.
 * Assembles all left-hand sidebar components.
 */
export default function Sidebar({
  roomId,
  users = [],
  currentUsername = "",
  isDark = true,
  onThemeToggle,
  onLeave,
}) {
  return (
    <aside className="w-14 lg:w-[280px] h-screen bg-[#0f0f17] border-r border-white/6 flex flex-col overflow-hidden shrink-0 transition-all duration-150">
      {/* Header Area */}
      <SidebarLogo />

      {/* Room ID display with copy action */}
      <RoomInfo roomId={roomId} />

      {/* Dynamic list of online collaborators */}
      <CollaboratorsList users={users} currentUser={currentUsername} />

      {/* Footer operations (theme and navigation out of workspace) */}
      <SidebarActions
        isDark={isDark}
        onThemeToggle={onThemeToggle}
        onLeave={onLeave}
      />
    </aside>
  );
}
