import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Navbar } from "../components/ui/Navbar";
import { AuthCard } from "../components/ui/AuthCard";
import { TextInput } from "../components/ui/TextInput";
import { Button } from "../components/ui/Button";
import { BackLink } from "../components/ui/BackLink";

/**
 * JoinRoomPage Page component.
 * Route: "/join"
 */
export default function JoinRoomPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const queryRoomId = searchParams.get("room") || "";

  const [roomId, setRoomId] = useState(queryRoomId);
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState({ roomId: "", username: "" });
  const [loading, setLoading] = useState(false);

  // Sync state if query parameter changes
  useEffect(() => {
    if (queryRoomId) {
      setRoomId(queryRoomId);
    }
  }, [queryRoomId]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedRoomId = roomId.trim();
    const trimmedUsername = username.trim();
    const newErrors = { roomId: "", username: "" };
    let hasFailed = false;

    // Room ID validations
    if (!trimmedRoomId) {
      newErrors.roomId = "Room ID is required.";
      hasFailed = true;
    } else if (/\s/.test(trimmedRoomId)) {
      newErrors.roomId = "Room ID cannot contain spaces.";
      hasFailed = true;
    }

    // Display Name validations
    if (!trimmedUsername) {
      newErrors.username = "Display name is required.";
      hasFailed = true;
    } else if (trimmedUsername.length > 32) {
      newErrors.username = "Display name must be under 32 characters.";
      hasFailed = true;
    }

    if (hasFailed) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    // Save display name to localStorage
    localStorage.setItem("devhive_username", trimmedUsername);

    // Navigate to workspace with navigation state
    navigate(`/room/${trimmedRoomId}`, {
      state: { username: trimmedUsername, roomId: trimmedRoomId },
    });
  };

  const handleRoomIdChange = (e) => {
    setRoomId(e.target.value);
    if (errors.roomId) {
      setErrors((prev) => ({ ...prev, roomId: "" }));
    }
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    if (errors.username) {
      setErrors((prev) => ({ ...prev, username: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 relative z-10 pt-[120px] pb-16">
        <AuthCard
          title="Join a Room"
          subtitle="Enter the Room ID shared with you to start collaborating."
        >
          <form onSubmit={handleSubmit} className="flex flex-col w-full">
            {/* Room ID input */}
            <TextInput
              label="Room ID"
              placeholder="e.g. devhive-f4a92c"
              value={roomId}
              onChange={handleRoomIdChange}
              error={errors.roomId}
              monospace
              name="roomId"
              className="mb-6"
            />

            {/* Display Name Input */}
            <TextInput
              label="Display Name"
              placeholder="e.g. Alex"
              value={username}
              onChange={handleUsernameChange}
              error={errors.username}
              autoFocus={!queryRoomId}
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
              Join Room
            </Button>

            {/* Home navigation back link */}
            <BackLink to="/" />
          </form>
        </AuthCard>
      </main>
    </div>
  );
}
