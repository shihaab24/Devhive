import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/workspace/Sidebar";
import EditorArea from "../components/workspace/EditorArea";

/**
 * WorkspacePage component.
 * Route: "/room/:roomId"
 */
export default function WorkspacePage() {
  const { roomId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve display name from navigation state or localStorage fallback
  const username =
    location.state?.username || localStorage.getItem("devhive_username");

  // Route Guard: redirect to join page if username is missing
  useEffect(() => {
    if (!username && roomId) {
      navigate(`/join?room=${roomId}`, { replace: true });
    }
  }, [username, roomId, navigate]);

  // Set document title
  useEffect(() => {
    if (roomId) {
      document.title = `Room ${roomId} — DevHive`;
    }
  }, [roomId]);

  // Workspace-specific state
  const [users, setUsers] = useState([]);
  const [isDark, setIsDark] = useState(true);

  // Handle Leave Room flow
  const handleLeaveRoom = () => {
    // Clear display name from localStorage
    localStorage.removeItem("devhive_username");
    // Return to Landing Page
    navigate("/");
  };

  // If redirecting, render nothing to avoid setting up socket connections
  if (!username) {
    return null;
  }

  const monacoTheme = isDark ? "vs-dark" : "vs";

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100 font-sans overflow-hidden">
      {/* 1. Mobile Fallback Screen (< 768px viewport) */}
      <div className="md:hidden flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <svg
          viewBox="0 0 24 24"
          width="48"
          height="48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-indigo-500 mb-6"
        >
          <path d="M12 2L2 7v10l10 5 10-5V7z" />
        </svg>
        <p className="text-slate-300 text-[15px] font-medium leading-relaxed max-w-xs">
          DevHive is designed for desktop. Please open on a larger screen for the
          best experience.
        </p>
      </div>

      {/* 2. Workspace Layout (>= 768px viewport) */}
      <div className="hidden md:flex h-screen w-full overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          roomId={roomId}
          users={users}
          currentUsername={username}
          isDark={isDark}
          onThemeToggle={setIsDark}
          onLeave={handleLeaveRoom}
        />

        {/* Right Editor Area */}
        <EditorArea
          roomId={roomId}
          username={username}
          theme={monacoTheme}
          onUsersChange={setUsers}
        />
      </div>
    </div>
  );
}
