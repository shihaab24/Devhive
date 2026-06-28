import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "./Button";
import { LogIn } from "./Icons";

/**
 * Global Navbar.
 * Displayed on Landing, Create, and Join screens. Includes brand logo and navigation action.
 */
export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoClick = () => {
    navigate("/");
  };

  const handleJoinClick = () => {
    navigate("/join");
  };

  // Hide Join Room button if user is already on the join page
  const showJoinButton = location.pathname !== "/join";

  return (
    <nav className="fixed top-0 left-0 w-full h-[56px] bg-[#0a0a0f]/85 backdrop-blur-md border-b border-white/6 px-6 flex items-center justify-between z-50">
      {/* Brand Logo & Wordmark */}
      <div
        onClick={handleLogoClick}
        className="flex items-center gap-2.5 cursor-pointer select-none group"
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-indigo-500 transition-transform duration-300 group-hover:rotate-12"
        >
          <path d="M12 2L2 7v10l10 5 10-5V7z" />
        </svg>
        <span className="text-white font-semibold text-[15px] tracking-tight">
          DevHive
        </span>
      </div>

      {/* Navigation action */}
      <div>
        {showJoinButton && (
          <Button
            variant="ghost"
            icon={LogIn}
            onClick={handleJoinClick}
            className="text-[13px] font-medium"
          >
            Join a Room
          </Button>
        )}
      </div>
    </nav>
  );
};
