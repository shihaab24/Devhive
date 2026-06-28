import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import CreateRoomPage from "./pages/CreateRoomPage";
import JoinRoomPage from "./pages/JoinRoomPage";
import WorkspacePage from "./pages/WorkspacePage";

/**
 * Main App entry routing.
 * Manages route mappings between Landing, Create Room, Join Room, and Workspace pages.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/create" element={<CreateRoomPage />} />
        <Route path="/join" element={<JoinRoomPage />} />
        <Route path="/room/:roomId" element={<WorkspacePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
