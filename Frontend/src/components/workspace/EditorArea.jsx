import React from "react";
import EditorToolbar from "./EditorToolbar";
import CollaborativeEditor from "./CollaborativeEditor";

/**
 * EditorArea component.
 * Layout container for the workspace editor area (toolbar and collaborative editor).
 */
export default function EditorArea({
  roomId,
  username,
  theme = "vs-dark",
  onUsersChange,
}) {
  return (
    <section className="flex-1 h-screen flex flex-col bg-[#0a0a0f] min-w-0">
      {/* Editor toolbar */}
      <EditorToolbar roomId={roomId} isDark={theme === "vs-dark"} />

      {/* Actual collaborative text editor */}
      <CollaborativeEditor
        roomId={roomId}
        username={username}
        theme={theme}
        onUsersChange={onUsersChange}
      />
    </section>
  );
}
