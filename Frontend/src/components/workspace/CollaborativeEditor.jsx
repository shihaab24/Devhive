import React, { useRef, useMemo, useEffect } from "react";
import { Editor } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";

/**
 * CollaborativeEditor component.
 * Integrates Monaco Editor with Yjs CRDTs and Socket.io communication.
 * Preserves the V1 real-time sync hooks, refs, and log tracing verbatim.
 */
export default function CollaborativeEditor({
  roomId,
  username,
  theme = "vs-dark",
  onUsersChange,
}) {
  const editorRef = useRef(null);
  const initializedRef = useRef(false);
  const bindingRef = useRef(null);
  const syncReadyRef = useRef(false);

  // Yjs document instances (preserved from V1)
  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText("monaco"), [ydoc]);

  // Log Trace function (preserved from V1)
  const logTrace = (event, detail = {}) => {
    const entry = {
      event,
      roomId,
      username,
      synced: syncReadyRef.current,
      initialized: initializedRef.current,
      yText: yText.toString(),
      modelValue: editorRef.current?.getModel?.()?.getValue?.() ?? "",
      ...detail,
    };

    if (typeof window !== "undefined") {
      window.__devHiveTrace = [...(window.__devHiveTrace || []), entry];
    }

    console.log("[devhive]", event, entry);
  };

  // Setter wrapper for logging (preserved from V1)
  const wrapModelSetValue = (model) => {
    if (model.__devHiveWrapped) return model;

    const originalSetValue = model.setValue.bind(model);
    model.setValue = (...args) => {
      logTrace("model.setValue()", { value: args[0] });
      return originalSetValue(...args);
    };
    model.__devHiveWrapped = true;
    return model;
  };

  // Text insertion wrapper for logging (preserved from V1)
  const wrapYTextInsert = (text) => {
    if (text.__devHiveWrapped) return text;

    const originalInsert = text.insert.bind(text);
    text.insert = (...args) => {
      logTrace("yText.insert()", { args, before: text.toString() });
      const result = originalInsert(...args);
      logTrace("yText.insert():after", { after: text.toString() });
      return result;
    };
    text.__devHiveWrapped = true;
    return text;
  };

  // Editor initializer (preserved from V1)
  const initializeEditor = () => {
    const editor = editorRef.current;
    const model = editor?.getModel?.();

    if (
      !editor ||
      !model ||
      initializedRef.current ||
      !syncReadyRef.current ||
      bindingRef.current
    ) {
      return;
    }

    logTrace("initializeEditor()", { phase: "before-init" });

    wrapYTextInsert(yText);
    wrapModelSetValue(model);

    if (yText.toString().length === 0) {
      logTrace("initializeEditor()", { phase: "seed-template" });
      // yText.insert(0, DEFAULT_CODE)
      // model.setValue(DEFAULT_CODE)
    } else {
      logTrace("initializeEditor()", { phase: "load-existing-doc" });
      model.setValue(yText.toString());
    }

    logTrace("new MonacoBinding()", { phase: "before-binding" });
    bindingRef.current = new MonacoBinding(yText, model, new Set([editor]));
    logTrace("new MonacoBinding()", { phase: "after-binding" });
    initializedRef.current = true;
  };

  // Mount callback (preserved from V1)
  const handleMount = (editor) => {
    editorRef.current = editor;
    logTrace("Editor onMount", { phase: "mount" });

    const model = editor.getModel();
    if (!model) return;

    wrapModelSetValue(model);
    initializeEditor();
  };

  // Synchronization and connection lifecycle (preserved from V1)
  useEffect(() => {
    if (!username || !roomId) return;

    initializedRef.current = false;
    bindingRef.current = null;
    syncReadyRef.current = false;

    logTrace("React useEffect", { phase: "provider-created" });

    const backendUrl = import.meta.env.VITE_SOCKET_URL || "/";
    const provider = new SocketIOProvider(backendUrl, roomId, ydoc, {
      autoConnect: true,
    });

    provider.awareness.setLocalStateField("user", { username });

    provider.on("status", (status) => {
      logTrace("provider.on('status')", { status });
    });

    provider.on("sync", (isSynced) => {
      syncReadyRef.current = Boolean(isSynced);
      logTrace("provider.on('sync')", { isSynced });
      initializeEditor();
    });

    const syncUsers = () => {
      const states = Array.from(provider.awareness.getStates().values());
      const nextUsers = states
        .filter((state) => state.user && state.user.username)
        .map((state) => state.user);
      if (onUsersChange) {
        onUsersChange(nextUsers);
      }
    };

    syncUsers();
    provider.awareness.on("change", syncUsers);

    const handleBeforeUnload = () => {
      provider.awareness.setLocalStateField("user", null);
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      logTrace("React useEffect cleanup", { phase: "cleanup" });
      initializedRef.current = false;
      bindingRef.current = null;
      syncReadyRef.current = false;
      provider.awareness.off("change", syncUsers);
      provider.awareness.setLocalStateField("user", null);
      provider.disconnect();
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [username, roomId, ydoc]);

  return (
    <div className="flex-1 min-h-0 w-full relative">
      <Editor
        height="100%"
        defaultLanguage="javascript"
        theme={theme}
        defaultValue={`function hello() {
  console.log("Hello from DevHive")
}
`}
        onMount={handleMount}
        options={{
          fontSize: 14,
          fontFamily: "'Geist Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace",
          lineHeight: 22,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
          renderLineHighlight: "line",
          padding: { top: 16 },
          fontLigatures: true,
        }}
      />
    </div>
  );
}
