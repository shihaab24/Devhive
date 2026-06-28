import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/ui/Navbar";
import { AuthCard } from "../components/ui/AuthCard";
import { RoomIdField } from "../components/ui/RoomIdField";
import { TextInput } from "../components/ui/TextInput";
import { Button } from "../components/ui/Button";
import { BackLink } from "../components/ui/BackLink";
import { generateRoomId } from "../utils/generateRoomId";

/**
 * CreateRoomPage Page component.
 * Route: "/create"
 */
export default function CreateRoomPage() {
  const navigate = useNavigate();

  // Generate Room ID once on mount
  const [roomId] = useState(() => generateRoomId());
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedUsername = username.trim();

    // Validations
    if (!trimmedUsername) {
      setError("Display name is required.");
      return;
    }

    if (trimmedUsername.length > 32) {
      setError("Display name must be under 32 characters.");
      return;
    }

    setLoading(true);

    // Save display name to localStorage
    localStorage.setItem("devhive_username", trimmedUsername);

    // Navigate to workspace with navigation state
    navigate(`/room/${roomId}`, {
      state: { username: trimmedUsername, roomId },
    });
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    // Clear error message as user types
    if (error) {
      setError("");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 relative z-10 pt-[120px] pb-16">
        <AuthCard
          title="Create a Room"
          subtitle="Share the Room ID with collaborators to code together."
        >
          <form onSubmit={handleSubmit} className="flex flex-col w-full">
            {/* Room ID display field */}
            <RoomIdField value={roomId} readonly copyable />

            {/* Display Name Input */}
            <TextInput
              label="Display Name"
              placeholder="e.g. Alex"
              value={username}
              onChange={handleUsernameChange}
              error={error}
              autoFocus
              name="username"
              className="mb-6"
            />

            {/* Action button */}
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              fullWidth
            >
              Create & Join Room
            </Button>

            {/* Home navigation back link */}
            <BackLink to="/" />
          </form>
        </AuthCard>
      </main>
    </div>
  );
}
