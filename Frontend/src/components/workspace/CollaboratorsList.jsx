import React from "react";
import { getAvatarColor, getInitials } from "../../utils/avatarColor";

/**
 * CollaboratorsList component.
 * Lists the connected users with initials, deterministic color, and active presence dot.
 */
export default function CollaboratorsList({ users = [], currentUser = "" }) {
  return (
    <div className="p-4 flex-1 overflow-y-auto flex flex-col min-h-0">
      {/* Header and online count */}
      <div className="lg:flex hidden items-center justify-between mb-4 shrink-0 select-none">
        <span className="text-slate-600 text-[11px] font-semibold tracking-wider uppercase">
          Collaborators
        </span>
        <span className="text-slate-500 text-[12px] font-normal">
          {users.length} online
        </span>
      </div>

      {/* User listing */}
      <ul role="list" className="flex flex-col gap-1.5">
        {users.map((user, index) => {
          const isMe = user.username === currentUser;
          const avatarBg = getAvatarColor(user.username);
          const initials = getInitials(user.username);

          return (
            <li
              key={`${user.username}-${index}`}
              role="listitem"
              className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-white/[0.02] transition-colors duration-150 animate-fade-in group justify-center lg:justify-start"
            >
              {/* Avatar circle with tooltip */}
              <div
                title={user.username + (isMe ? " (You)" : "")}
                aria-label={`${user.username}'s avatar`}
                style={{ backgroundColor: avatarBg }}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[13px] font-semibold select-none shrink-0 transition-transform duration-150 group-hover:scale-105"
              >
                {initials}
              </div>

              {/* Username label (Desktop only) */}
              <div className="lg:flex hidden items-center justify-between flex-1 min-w-0">
                <span className="text-slate-200 text-sm font-normal truncate">
                  {user.username}
                  {isMe && (
                    <span className="text-slate-500 text-[12px] font-normal italic ml-1.5">
                      (You)
                    </span>
                  )}
                </span>
                
                {/* Active presence dot */}
                <div
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#22c55e] presence-dot shrink-0 ml-2"
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
