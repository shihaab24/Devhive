# DevHive Specification Document

This document serves as the complete source of truth for the DevHive codebase. It details the architecture, features, data structures, and rebuilding instructions for the application.

---

## 1. Project Overview

### Description
**DevHive** is a lightweight, web-based, real-time collaborative code editor. It enables developers to join shared rooms and write JavaScript code simultaneously in a synchronised, syntax-highlighted editor workspace.

### Core User Problem Solved
When developers or teams need to collaborate on code in real time (e.g., during pair programming, code reviews, technical interviews, or quick brainstorming sessions), setting up full development environments or using screen-sharing tools is cumbersome. DevHive solves this by providing a zero-setup, instant collaborative workspace accessible via a simple web URL.

### Metadata
- **Project Name:** DevHive
- **Tagline:** A real-time collaborative developer workspace.
- **Intended Audience:** Software developers, pair programmers, technical interviewers, and students seeking instant shared workspaces.

---

## 2. Current Architecture

The application is structured as a decoupled client-server project containing two main directories: `Backend` (Node.js/Express) and `Frontend` (React/Vite).

```
Devhive/
├── Backend/                    # Node.js Server Environment
│   ├── Public/                 # Built frontend assets served by Express
│   │   ├── assets/             # Bundled JS and CSS files
│   │   ├── favicon.svg
│   │   ├── icons.svg
│   │   └── index.html
│   ├── package.json
│   └── server.js               # Entry point of the Express & Socket.io server
└── Frontend/                   # Vite + React Development Environment
    ├── public/                 # Static assets
    │   ├── favicon.svg
    │   └── icons.svg
    ├── src/                    # Source code
    │   ├── App/
    │   │   ├── App.css         # Tailwind directives
    │   │   └── App.jsx         # App component (state, sockets, logic)
    │   └── main.jsx            # Application entry point
    ├── index.html              # HTML shell
    ├── package.json
    ├── tsconfig.json           # IDE & compilation options
    └── vite.config.js          # Vite plugins configuration
```

### Frontend
- **Framework:** React 19 (`react` & `react-dom` version `^19.2.7`)
- **Key Libraries:**
  - `vite` (v8) as the build tool
  - `tailwindcss` (v4) for style styling
  - `@monaco-editor/react` (`^4.7.0`) for code editing
  - `yjs` (`^13.6.31`) for the CRDT data structures
  - `y-socket.io` (`^1.1.3`) for connecting Yjs documents over WebSockets via Socket.io
  - `y-monaco` (`^0.1.6`) to bind Yjs documents directly to the Monaco editor model

### Backend
- **Runtime:** Node.js (configured as ES Modules via `"type": "module"`)
- **Framework:** Express 5 (`express` version `^5.2.1`)
- **Key Libraries:**
  - `socket.io` (`^4.8.3`) for real-time WebSocket communication
  - `y-socket.io` (`^1.1.3`) to run the collaborative Yjs server-side provider

### Real-Time Layer (Live Collaboration)
The collaborative editor relies on **Yjs** CRDTs synchronized over **Socket.io**.
- The client initialises a `Y.Doc` document containing a shared text type (`yText`).
- The `SocketIOProvider` connects to the backend and handles synchronization packets.
- The backend runs `YSocketIO` from `y-socket.io/dist/server`, which automatically binds to the Socket.io server.
- Rooms are handled dynamically: when a client connects to the WebSocket provider and specifies a room, the server-side provider instantiates or retrieves the `Y.Doc` for that room, syncing edits across all connected peers.
- **Trace Logger:** The frontend implements custom trace wrapping (`window.__devHiveTrace`) around `yText.insert` and `model.setValue` for runtime validation.

### Database & Storage
- **Persistence:** **None**.
- **In-Memory Store:** The server keeps track of active rooms and synchronized document states entirely in RAM. If the server restarts or all clients in a room disconnect, the document contents and room states are lost.
- **User Presence:** Managed dynamically via the **Yjs Awareness** protocol. User connection/disconnection updates are propagated to peers in-memory and are not stored in any database.

### Communication
- **REST Endpoints:** Serve static files and provide server health checks on port `3000`.
- **WebSockets (Socket.io):** Establish connection on port `3000` (or `VITE_SOCKET_URL`) to perform real-time updates and synchronization.

---

## 3. Current Features (Working State)

### 1. Collaborative Code Editing
- **Description:** Real-time collaborative editor using Monaco Editor. Multiple users typing in the same room see each other's edits merge automatically.
- **Files/Components:**
  - [`Frontend/src/App/App.jsx`](file:///c:/Users/shiha/Desktop/PROJECTS/Devhive/Frontend/src/App/App.jsx)
- **Known Limitations & Bugs:**
  - Language is locked to Javascript.
  - Theme is locked to Dark (`vs-dark`).
  - Standard template code is loaded in Monaco default value, but if Yjs document initializes as empty, it does not auto-populate Yjs with this code. Instead, the local Monaco value overrides Yjs upon editing.

### 2. User Presence Tracking (Awareness List)
- **Description:** Displays list of active users in the room in a sidebar on the left.
- **Files/Components:**
  - [`Frontend/src/App/App.jsx`](file:///c:/Users/shiha/Desktop/PROJECTS/Devhive/Frontend/src/App/App.jsx) (handles local state awareness via `provider.awareness.setLocalStateField` and updates users array via `provider.awareness.on("change", ...)`).
- **Known Limitations & Bugs:**
  - No user avatars or color mappings.
  - No visual cursor markers inside the code editor to show where other users are typing.

### 3. Room Management
- **Description:** Allows users to join a room by typing its name. Room parameters are parsed from the query string (`?room=name`).
- **Files/Components:**
  - [`Frontend/src/App/App.jsx`](file:///c:/Users/shiha/Desktop/PROJECTS/Devhive/Frontend/src/App/App.jsx)
- **Known Limitations & Bugs:**
  - No listing of active rooms.
  - Anyone can join any room if they know the room name.

### 4. Application Health Check
- **Description:** REST endpoint to check server availability.
- **Files/Components:**
  - [`Backend/server.js`](file:///c:/Users/shiha/Desktop/PROJECTS/Devhive/Backend/server.js)
- **Endpoint:** `GET /health`

---

## 4. All Screens & UI State

### 1. Join Screen
- **Route:** `/` (when `username` state is empty / not in URL query parameters)
- **UI Elements:**
  - Centered login block with a deep-dark background (`bg-gray-950`).
  - Inputs for Username (`name="username"`, rounded gray-800 field) and Room Name (`name="room"`, defaults to `"monaco"`).
  - Submit "Join" button (amber background, dark text).
- **Interactions:**
  - Typing in fields.
  - Pressing Enter or clicking "Join" triggers form submit, setting username/room states, and updating URL query string via `window.history.pushState`.

### 2. Collaborative Workspace Screen
- **Route:** `/?username=...&room=...` (or when `username` state is populated)
- **UI Elements:**
  - **Left Sidebar (25% width):** Light amber background (`bg-amber-50`). Shows "Users" title and list of currently active users in the room. Each user name is in a rounded dark gray badge (`bg-gray-800`).
  - **Right Editor Canvas (75% width):** Rounded container housing the full-height Monaco Editor instance styled in `vs-dark`.
- **Interactions:**
  - Typing in the code editor workspace (propagated to peers).
  - Refreshing or closing window (unregisters user from room via awareness cleanup).

---

## 5. Data Models & State

### Data Shapes

#### User Object (Awareness)
```json
{
  "username": "string"
}
```

#### Room Entity (Implicit)
Represented on the backend dynamically. No explicit schema exists. `y-socket.io` manages documents internally as a map:
```typescript
Map<string, Y.Doc> // Key is roomId, Value is the Yjs document
```

### State Management

#### Frontend State
- **React Local States:**
  - `username` (string): State initialized from URL query params or empty string.
  - `roomId` (string): Room identification state (defaults to `"monaco"`).
  - `users` (array): List of active user presence states synced from provider awareness states.
- **Refs:**
  - `editorRef`: References Monaco editor instance.
  - `initializedRef`: Boolean tracking if `MonacoBinding` has been configured.
  - `bindingRef`: References active `MonacoBinding`.
  - `syncReadyRef`: Boolean representing document synchronization completeness.
- **Shared Documents:**
  - `ydoc` (`Y.Doc` instance): CRDT coordinator.
  - `yText` (`Y.Text` instance): Text CRDT type bound to editor content.

#### Backend State
- Managed in-memory by the `YSocketIO` provider instance. No physical storage database or Redis caching exists.

---

## 6. Socket / API Contract

### REST Endpoints

#### GET `/health`
- **Request:** None
- **Response (JSON):**
  ```json
  {
    "message": "ok",
    "success": true
  }
  ```

### WebSocket / Socket.io Events (Collaborative Namespace `/`)
Socket communication is managed under the hood by `y-socket.io`. Below are the protocol-specific events:

#### Client → Server
- **`connection`**: Initiated on page load if `username` is present.
- **`yjs-update`** (Binary payload): Client sends incremental changes to update the doc.
- **`yjs-awareness`** (Binary payload): Client sends updated local presence states (username, cursor focus).

#### Server → Client
- **`yjs-update`** (Binary payload): Broadcasts document updates to all peers in the room.
- **`yjs-awareness`** (Binary payload): Broadcasts changes in user list/presence.

---

## 7. Environment & Config

- **`VITE_SOCKET_URL`** (Frontend variable): Specifies the address of the backend Socket.io server. Falls back to `"/"` (relative paths/same-host) if not provided.
- **Port:** Server runs on port `3000` (defined in `Backend/server.js`).
- **CORS:** Configured to allow all origins (`*`) and HTTP methods `GET, POST`.

---

## 8. What Is NOT Built Yet (Known Gaps)

- **[UNCLEAR: Editor Cursor Mapping]**: Visual feedback for other cursors (e.g. highlighted line, cursor coordinates, and custom styling with user names) inside the editor is not implemented.
- **No Persistence Layer**: Closing the last client wipes the editor text. There is no DB integration or file saving.
- **Limited Languages & Themes**: Monaco Editor's configuration parameters (theme, language, font-size, layout) are hardcoded.
- **Authentication/Security**: No authentication mechanism; anyone can input any username and write to any room.
- **Multi-file System**: The workspace is restricted to a single text document. There is no folder directory or explorer interface.
- **Code Execution Environment**: There is no compilation, execution, or runtime environment wrapper to execute code.

---

## 9. Target Vision

Based on name conventions ("DevHive") and structure, the target application is intended to be a multi-tenant workspace where developer groups can open project scopes, manage multi-file directories, see multiplayer cursors, communicate via chat, and run/evaluate code in interactive sandboxes.

---

## 10. Rebuild Instructions for a Coding Agent

To reconstruct this application from scratch, follow these instructions:

### Tech Stack
- **Backend:** Node.js (ESM), Express 5, Socket.io, `y-socket.io`
- **Frontend:** React 19, Vite, Tailwind CSS v4, Monaco Editor, Yjs, `y-monaco`, `y-socket.io`

### Order of Implementation

1. **Setup Workspace Directory & Package.json files:**
   - Create parent directory.
   - Create `Backend` folder, run npm init with `"type": "module"`, install `express`, `socket.io`, `y-socket.io`.
   - Create `Frontend` folder, install react, react-dom, tailwindcss, vite, typescript (for types), `@monaco-editor/react`, `yjs`, `y-monaco`, `y-socket.io`.

2. **Develop the Backend Server (`Backend/server.js`):**
   - Configure basic Express routing to serve static public folders.
   - Initialise the HTTP Server and mount Socket.io on it with wide CORS permissions.
   - Setup `YSocketIO` wrapper and initialize it to handle Yjs syncing.
   - Define `/health` test endpoint.

3. **Develop Frontend Infrastructure:**
   - Configure `vite.config.js` to parse React components and inject Tailwind CSS v4 stylesheets.
   - Initialise Tailwind inside `App.css` (`@import "tailwindcss"`).
   - Setup entry point at `main.jsx`.

4. **Implement UI & Collaboration Logic (`Frontend/src/App/App.jsx`):**
   - Create join screen form matching username/room query inputs.
   - Implement `SocketIOProvider` linking with backend URL and target room.
   - Set up `ydoc` document bindings using `MonacoBinding` to connect `yText` data models to the Monaco Editor.
   - Monitor and map socket awareness updates to dynamic users list sidebar.
   - Setup window exit awareness cleanup.

5. **Build & Bundle:**
   - Run `npm run build` in the `Frontend` directory to generate distribution files (`dist/`).
   - Copy or build frontend assets directly into the backend static folder `Backend/Public` to serve locally.
