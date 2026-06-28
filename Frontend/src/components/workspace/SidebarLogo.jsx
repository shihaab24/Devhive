import React from "react";

/**
 * SidebarLogo component.
 * Renders the brand logo mark and wordmark inside the sidebar header.
 */
export default function SidebarLogo() {
  return (
    <div className="h-[56px] border-b border-white/6 px-4 flex items-center gap-2.5 select-none shrink-0">
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-indigo-500"
      >
        <path d="M12 2L2 7v10l10 5 10-5V7z" />
      </svg>
      <span className="text-white font-semibold text-[15px] tracking-tight">
        DevHive
      </span>
    </div>
  );
}
