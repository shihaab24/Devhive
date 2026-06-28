import "./App.css"
import { Editor } from "@monaco-editor/react"
import { MonacoBinding } from "y-monaco"
import { useRef, useMemo, useState, useEffect } from "react"
import * as Y from "yjs"
import { SocketIOProvider } from "y-socket.io"

// const DEFAULT_CODE = `function hello() {
//   console.log("Hello from DevHive")
// }
// `
const DEFAULT_ROOM = "monaco"

function App() {
  const editorRef = useRef(null)
  const [username, setUsername] = useState(() => {
    return new URLSearchParams(window.location.search).get("username") || ""
  })
  const [roomId, setRoomId] = useState(() => {
    return new URLSearchParams(window.location.search).get("room") || DEFAULT_ROOM
  })
  const [users, setUsers] = useState([])
  const initializedRef = useRef(false)
  const bindingRef = useRef(null)
  const syncReadyRef = useRef(false)

  const ydoc = useMemo(() => new Y.Doc(), [])
  const yText = useMemo(() => ydoc.getText("monaco"), [ydoc])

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
    }

    if (typeof window !== "undefined") {
      window.__devHiveTrace = [...(window.__devHiveTrace || []), entry]
    }

    console.log("[devhive]", event, entry)
  }

  const wrapModelSetValue = (model) => {
    if (model.__devHiveWrapped) return model

    const originalSetValue = model.setValue.bind(model)
    model.setValue = (...args) => {
      logTrace("model.setValue()", { value: args[0] })
      return originalSetValue(...args)
    }
    model.__devHiveWrapped = true
    return model
  }

  const wrapYTextInsert = (text) => {
    if (text.__devHiveWrapped) return text

    const originalInsert = text.insert.bind(text)
    text.insert = (...args) => {
      logTrace("yText.insert()", { args, before: text.toString() })
      const result = originalInsert(...args)
      logTrace("yText.insert():after", { after: text.toString() })
      return result
    }
    text.__devHiveWrapped = true
    return text
  }

  const initializeEditor = () => {
    const editor = editorRef.current
    const model = editor?.getModel?.()

    if (!editor || !model || initializedRef.current || !syncReadyRef.current || bindingRef.current) {
      return
    }

    logTrace("initializeEditor()", { phase: "before-init" })

    wrapYTextInsert(yText)
    wrapModelSetValue(model)

    if (yText.toString().length === 0) {
      logTrace("initializeEditor()", { phase: "seed-template" })
      // yText.insert(0, DEFAULT_CODE)
      // model.setValue(DEFAULT_CODE)
    } else {
      logTrace("initializeEditor()", { phase: "load-existing-doc" })
      model.setValue(yText.toString())
    }

    logTrace("new MonacoBinding()", { phase: "before-binding" })
    bindingRef.current = new MonacoBinding(yText, model, new Set([editor]))
    logTrace("new MonacoBinding()", { phase: "after-binding" })
    initializedRef.current = true
  }

  const handleMount = (editor) => {
    editorRef.current = editor
    logTrace("Editor onMount", { phase: "mount" })

    const model = editor.getModel()
    if (!model) return

    wrapModelSetValue(model)
    initializeEditor()
  }

  const handleJoin = (e) => {
    e.preventDefault()
    const nextUsername = e.target.username.value.trim()
    const nextRoom = e.target.room.value.trim() || DEFAULT_ROOM

    setUsername(nextUsername)
    setRoomId(nextRoom)

    const params = new URLSearchParams(window.location.search)
    params.set("username", nextUsername)
    params.set("room", nextRoom)
    window.history.pushState({}, "", `${window.location.pathname}?${params.toString()}`)
  }

  useEffect(() => {
    if (!username) return

    initializedRef.current = false
    bindingRef.current = null
    syncReadyRef.current = false

    logTrace("React useEffect", { phase: "provider-created" })

    const backendUrl = import.meta.env.VITE_SOCKET_URL || "/"
    const provider = new SocketIOProvider(backendUrl, roomId, ydoc, {
      autoConnect: true,
    })

    provider.awareness.setLocalStateField("user", { username })

    provider.on("status", (status) => {
      logTrace("provider.on('status')", { status })
    })

    provider.on("sync", (isSynced) => {
      syncReadyRef.current = Boolean(isSynced)
      logTrace("provider.on('sync')", { isSynced })
      initializeEditor()
    })

    const syncUsers = () => {
      const states = Array.from(provider.awareness.getStates().values())
      const nextUsers = states
        .filter((state) => state.user && state.user.username)
        .map((state) => state.user)
      setUsers(nextUsers)
    }

    syncUsers()
    provider.awareness.on("change", syncUsers)

    const handleBeforeUnload = () => {
      provider.awareness.setLocalStateField("user", null)
    }

    window.addEventListener("beforeunload", handleBeforeUnload)

    return () => {
      logTrace("React useEffect cleanup", { phase: "cleanup" })
      initializedRef.current = false
      bindingRef.current = null
      syncReadyRef.current = false
      provider.awareness.off("change", syncUsers)
      provider.awareness.setLocalStateField("user", null)
      provider.disconnect()
      window.removeEventListener("beforeunload", handleBeforeUnload)
    }
  }, [username, roomId, ydoc])

  if (!username) {
    return (
      <main className="flex h-screen w-full items-center justify-center gap-4 bg-gray-950 p-4">
        <form onSubmit={handleJoin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your username"
            className="rounded-lg bg-gray-800 p-2 text-white"
            name="username"
          />
          <input
            type="text"
            defaultValue={DEFAULT_ROOM}
            placeholder="Enter room"
            className="rounded-lg bg-gray-800 p-2 text-white"
            name="room"
          />
          <button className="rounded-lg bg-amber-50 p-2 font-bold text-gray-950">
            Join
          </button>
        </form>
      </main>
    )
  }

  return (
    <main className="flex h-screen w-full gap-4 bg-gray-950 p-4">
      <aside className="h-full w-1/4 rounded-lg bg-amber-50">
        <h2 className="border-b border-gray-300 p-4 text-2xl font-bold">Users</h2>
        <ul className="p-4">
          {users.map((user, index) => (
            <li key={`${user.username}-${index}`} className="mb-2 rounded bg-gray-800 p-2 text-white">
              {user.username}
            </li>
          ))}
        </ul>
      </aside>
      <section className="w-3/4 overflow-hidden rounded-lg bg-neutral-800">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          theme="vs-dark"
          defaultValue={`function hello() {
  console.log("Hello from DevHive")
}
`}
          onMount={handleMount}
        />
      </section>
    </main>
  )
}

export default App