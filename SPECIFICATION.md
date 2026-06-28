# DevHive V2 — Complete Product Specification

**Version:** 2.0  
**Status:** Ready for Implementation  
**Prepared for:** Engineering Team / AI Coding Agent  
**Source:** Derived from DevHive V1 codebase audit + V2 product vision  

> This document is the single source of truth for DevHive V2.  
> All decisions made here supersede V1 conventions unless explicitly stated as preserved.  
> Do not begin implementation without reading every section.

---

## Table of Contents

1. Product Vision
2. UX Goals
3. Information Architecture
4. Complete User Flow
5. Screen-by-Screen Specifications
6. Component Hierarchy
7. Component Responsibilities
8. Route Structure
9. State Management
10. Backend Compatibility
11. Existing Functionality to Preserve
12. New Functionality
13. UI Component Specifications
14. Validation Rules
15. Animations & Transitions
16. Responsive Behavior
17. Accessibility Requirements
18. Theme System
19. Future Extensibility
20. Implementation Phases
21. Acceptance Criteria
22. Risks & Mitigations
23. Edge Cases
24. Migration Strategy
25. File & Folder Impact
26. Development Order

---

## 1. Product Vision

DevHive is a modern, real-time collaborative coding workspace designed for developers who value speed, clarity, and professionalism. It enables multiple developers to edit the same file simultaneously in a shared room — with zero setup, zero accounts, and instant access.

### Brand Identity

- **Name:** DevHive
- **Tagline:** Code Together. Build Faster.
- **Personality:** Professional, minimal, developer-native. Not a toy. Not a game. A real tool.
- **Aesthetic references:** GitHub, Linear, Vercel, Raycast, Cursor, Warp
- **What it is NOT:** A neon cyberpunk editor. Not a gaming-inspired dark UI. Not flashy.

### Design Philosophy

The UI should communicate trust and competence at first glance. Every pixel earns its place. Whitespace is intentional. Interactions are smooth but never distracting. The tool disappears so the code can be the center of attention.

---

## 2. UX Goals

| Goal | Metric |
|------|--------|
| First meaningful interaction under 10 seconds | User can be in a room within 3 clicks |
| Zero learning curve | No tooltips or tutorials required |
| Instant feedback on every action | No silent failures |
| Collaboration feels natural | Users see peers without distraction |
| Professional first impression | Landing page communicates value in under 5 seconds |

### UX Principles

1. **Clarity over cleverness.** Labels are obvious. Actions are predictable.
2. **Inline feedback.** No popups, alerts, or modals for simple actions. Feedback lives in the element that triggered it.
3. **Progressive disclosure.** Only show what the user needs at each step.
4. **Keyboard first.** Every flow navigable without a mouse.
5. **Dark by default.** Editor-native aesthetic that developers expect.

---

## 3. Information Architecture

```
DevHive
├── Landing Page                  /
│   ├── Hero Section
│   ├── Create Room CTA           → /create
│   └── Join Room CTA             → /join
│
├── Create Room Page              /create
│   ├── Generated Room ID (read-only)
│   ├── Copy Room ID button
│   ├── Display Name input
│   └── Create & Join button      → /room/:roomId
│
├── Join Room Page                /join
│   ├── Room ID input
│   ├── Display Name input
│   └── Join Room button          → /room/:roomId
│
└── Collaborative Workspace       /room/:roomId
    ├── Left Sidebar (25%)
    │   ├── DevHive Logo
    │   ├── Room ID + Copy button
    │   ├── Collaborators list
    │   └── Bottom: Leave Room + Theme Toggle
    └── Editor Canvas (75%)
        ├── Editor Toolbar
        └── Monaco Editor (full height)
```

---

## 4. Complete User Flow

### Flow A — Create Room (Host)

```
1. User lands on /
2. Clicks "Create Room"
3. Navigates to /create
4. System auto-generates a unique Room ID (e.g. devhive-f4a92c)
5. User sees Room ID pre-filled in read-only field
6. User types Display Name
7. User optionally copies Room ID to share
8. User clicks "Create & Join Room"
9. Validation: Display Name must not be empty
10. If valid → navigate to /room/:roomId
11. Workspace loads, user is connected to room as first participant
12. Yjs document initialised and ready
```

### Flow B — Join Room (Invitee)

```
1. User receives Room ID from host (e.g. via chat, email)
2. User navigates to / (or directly to /join)
3. Clicks "Join Room" on landing page
4. Navigates to /join
5. User types Room ID
6. User types Display Name
7. User clicks "Join Room"
8. Validation: both fields required
9. If valid → navigate to /room/:roomId
10. Workspace loads, user joins existing Yjs session
11. Existing document content syncs to new user immediately
```

### Flow C — Leave Room

```
1. User clicks "Leave Room" in sidebar
2. Socket disconnects
3. Yjs awareness cleaned up
4. Navigate to /
```

### Flow D — Direct Room URL

```
1. User navigates directly to /room/devhive-f4a92c
2. No display name is known
3. Redirect to /join?room=devhive-f4a92c
4. Room ID is pre-filled from query parameter
5. User enters Display Name and joins
```

---

## 5. Screen-by-Screen Specifications

---

### Screen 1 — Landing Page (`/`)

#### Purpose
Introduce DevHive. Create immediate trust and direct the user to one of two actions.

#### Layout
- Full viewport height
- Centered content, vertically and horizontally
- Dark background: `#0a0a0f` (near-black with a very slight blue tint)
- Subtle noise or very faint dot-grid texture on background (optional, CSS only, no external images)

#### Navigation Bar
- Position: fixed top, full width
- Height: 56px
- Background: `rgba(10, 10, 15, 0.85)` with `backdrop-filter: blur(12px)`
- Border bottom: `1px solid rgba(255,255,255,0.06)`
- Left: DevHive logo mark (hexagon SVG icon) + "DevHive" wordmark in Inter 600
- Right: Ghost button "Join a Room" → navigates to `/join`
- No other nav items

#### Hero Section
- Centered, max-width: 680px
- Padding top: 160px (to clear navbar)

**Badge / Label** (above heading):
- Small pill: `"Real-time Collaboration"`
- Background: `rgba(99, 102, 241, 0.12)` (indigo tint)
- Border: `1px solid rgba(99, 102, 241, 0.25)`
- Text: Indigo-400, 12px, letter-spacing: 0.05em, uppercase

**Heading:**
- Line 1: `"Code Together."` — white, 56px, Inter 700
- Line 2: `"Build Faster."` — white, 56px, Inter 700
- Line 3: `"Collaborate Instantly."` — indigo-400, 56px, Inter 700
- Line height: 1.1
- On smaller viewports, scale down to 40px

**Subtext:**
- Below heading, margin-top: 24px
- Text: `"DevHive gives your team a shared code editor — no setup, no accounts, no friction. Just paste the link and start coding together."`
- Color: slate-400, 18px, line-height: 1.6
- Max-width: 520px, centered

**CTA Buttons:**
- Margin-top: 40px
- Side by side with 12px gap
- Button 1 — Primary: `"Create Room"`
  - Background: indigo-600
  - Hover: indigo-500
  - Text: white, 15px, Inter 500
  - Padding: 12px 28px
  - Border-radius: 8px
  - Icon: `lucide:plus` 16px left of text
  - onClick: navigate to `/create`
- Button 2 — Secondary: `"Join Room"`
  - Background: transparent
  - Border: `1px solid rgba(255,255,255,0.15)`
  - Hover: Background `rgba(255,255,255,0.06)`
  - Text: slate-300, 15px
  - Padding: 12px 28px
  - Border-radius: 8px
  - Icon: `lucide:log-in` 16px left of text
  - onClick: navigate to `/join`

**Mock Editor Preview (optional visual):**
- Below CTA, margin-top: 64px
- A static dark-themed code block styled to look like Monaco
- Shows 8-10 lines of sample JavaScript
- Left border accent in indigo
- Faint glow at top center
- This is purely decorative — no interaction
- If implementation is complex, omit entirely and ship with text-only hero

#### Footer
- Fixed bottom or at document end
- `"Built for developers, by developers."` — slate-600, 13px, centered
- No other footer content

---

### Screen 2 — Create Room (`/create`)

#### Purpose
Generate a unique room and let the host set their display name before entering.

#### Layout
- Same dark background as landing page
- Centered card, max-width: 440px
- Navbar same as landing (no changes)

#### Page Heading (above card)
- `"Create a Room"` — white, 28px, Inter 600
- Subtext: `"Share the Room ID with collaborators to code together."` — slate-400, 15px
- Margin-bottom: 32px

#### Card
- Background: `rgba(255,255,255,0.03)`
- Border: `1px solid rgba(255,255,255,0.08)`
- Border-radius: 12px
- Padding: 32px
- No box-shadow (flat card)

**Room ID Field:**
- Label: `"Room ID"` — slate-400, 13px, margin-bottom: 8px
- Input:
  - Read-only
  - Value: auto-generated on page load (see Room ID Generation below)
  - Background: `rgba(255,255,255,0.04)`
  - Border: `1px solid rgba(255,255,255,0.1)`
  - Border-radius: 8px
  - Padding: 10px 14px
  - Text: slate-200, 15px, `font-family: 'Geist Mono', monospace`
  - Width: 100%
  - Right side: Copy button (icon only, inside the input right padding area)
    - Icon: `lucide:copy` default, switches to `lucide:check` on copy
    - Color: slate-500 default, indigo-400 on copy
    - Transition: 150ms
    - After 2000ms, reverts to copy icon
    - Tooltip on hover: `"Copy Room ID"`

**Display Name Field:**
- Label: `"Display Name"` — slate-400, 13px, margin-bottom: 8px
- Input:
  - Placeholder: `"e.g. Alex"`
  - Background: `rgba(255,255,255,0.04)`
  - Border: `1px solid rgba(255,255,255,0.1)`
  - Focus border: `1px solid rgba(99, 102, 241, 0.6)`
  - Focus outline: `0 0 0 3px rgba(99, 102, 241, 0.12)`
  - Border-radius: 8px
  - Padding: 10px 14px
  - Text: white, 15px
  - Width: 100%
  - Error state: border becomes `rgb(239, 68, 68)`, error message appears below

**Error Message (inline):**
- Appears below the relevant input on validation failure
- Text: `"Display name is required."` — red-400, 13px
- Icon: `lucide:alert-circle` 14px inline before text
- No animation — just appears/disappears

**Create & Join Room Button:**
- Full width
- Margin-top: 24px
- Background: indigo-600
- Hover: indigo-500
- Active: scale(0.98)
- Text: white, 15px, Inter 500
- Padding: 12px
- Border-radius: 8px
- Loading state: text changes to `"Joining..."`, spinner icon replaces left icon
- onClick: validate → navigate to `/room/:roomId` with state `{ username, roomId }`

**Back link:**
- Below button
- `"← Back to home"` — slate-500, 13px
- Hover: slate-300
- onClick: navigate to `/`

#### Room ID Generation Logic (Frontend)

Generate on component mount. Format: `devhive-XXXXXX` where X is alphanumeric (lowercase), 6 characters.

```
prefix: "devhive-"
suffix: random 6-char string from charset [a-z0-9]
example output: devhive-f4a92c, devhive-k7m3p1
```

Use `crypto.randomUUID()` or a custom generator using `Math.random()` with the charset above. The ID must be generated client-side on page load, stored in local component state, and not regenerated on re-renders (use `useState` initializer or `useMemo`).

---

### Screen 3 — Join Room (`/join`)

#### Purpose
Allow an invited developer to enter an existing room.

#### Layout
- Identical to Create Room layout (same card, same background)
- Max-width: 440px centered card

#### Page Heading
- `"Join a Room"` — white, 28px, Inter 600
- Subtext: `"Enter the Room ID shared with you to start collaborating."` — slate-400, 15px

#### Card Contents

**Room ID Field:**
- Label: `"Room ID"` — slate-400, 13px
- Input:
  - Editable
  - Placeholder: `"e.g. devhive-f4a92c"`
  - Pre-filled if `?room=` query param present in URL
  - Same styling as Create Room inputs
  - Font: `'Geist Mono', monospace` for the Room ID field specifically
  - Error: `"Room ID is required."` if empty on submit

**Display Name Field:**
- Label: `"Display Name"` — slate-400, 13px
- Input:
  - Placeholder: `"e.g. Alex"`
  - Same styling as Create Room
  - Error: `"Display name is required."` if empty on submit

**Join Room Button:**
- Same styling as "Create & Join Room" button
- Text: `"Join Room"`
- Loading state: `"Joining..."` with spinner

**Back link:**
- `"← Back to home"` same as Create Room page

---

### Screen 4 — Collaborative Workspace (`/room/:roomId`)

#### Purpose
The core product. Full-height collaborative editor with collaborator awareness.

#### Entry Guard
- On mount, check if a username is available (from router state or localStorage key `devhive_username`)
- If no username: redirect to `/join?room=:roomId`
- If username present: proceed to render workspace

#### Username Persistence
- When a user enters their Display Name on Create or Join screen, persist it to `localStorage` key `devhive_username`
- On workspace mount, read from router state first, then fall back to localStorage
- This prevents redirect loops when a user refreshes the workspace

#### Overall Layout
- Full viewport height (`100vh`), no overflow on body
- Flexbox row layout
- Left sidebar: fixed width 280px (does not flex-shrink)
- Main editor: fills remaining space (`flex: 1`)

---

#### Left Sidebar (280px width)

**Background:** `#0f0f17` (slightly lighter than page bg)  
**Border-right:** `1px solid rgba(255,255,255,0.06)`  
**Height:** 100vh  
**Display:** flex, flex-direction: column  
**Overflow:** hidden  

---

**Section 1 — Logo Area (top)**
- Height: 56px (matches navbar height aesthetic)
- Border-bottom: `1px solid rgba(255,255,255,0.06)`
- Padding: 0 16px
- Display: flex, align-items: center
- DevHive icon (hexagon SVG, 20px) + `"DevHive"` wordmark (Inter 600, 15px, white)

**Section 2 — Room Info**
- Padding: 16px
- Border-bottom: `1px solid rgba(255,255,255,0.06)`
- Label: `"ROOM"` — slate-600, 11px, letter-spacing: 0.1em, uppercase, margin-bottom: 8px
- Room ID row:
  - Room ID text: slate-300, 13px, `font-family: monospace`
  - Copy icon button (`lucide:copy` → `lucide:check`) same behavior as Create Room copy button
  - Both on same row, space-between

**Section 3 — Collaborators**
- Padding: 16px
- Flex: 1 (fills remaining sidebar space)
- Overflow-y: auto (scrollable if many users)
- Label: `"COLLABORATORS"` — slate-600, 11px, letter-spacing: 0.1em, uppercase, margin-bottom: 12px
- Followed by a count: `"3 online"` — slate-500, 12px (same line, pushed right)
- User list:
  - Each user row: flex, align-items: center, gap: 10px, padding: 8px 0
  - Avatar circle: 32px × 32px, border-radius: 50%
    - Background: deterministically generated from username (see Avatar Color Logic below)
    - Text: initials (first letter of display name, uppercase), 13px, Inter 600, white
  - Username: slate-200, 14px, Inter 400
  - `"(You)"` label appended for current user: slate-500, 12px, italic
  - Presence dot: 8px circle, right-aligned
    - Color: `#22c55e` (green-500) for all active users
    - Subtle pulse animation (see Animations section)

**Avatar Color Logic:**
Generate a deterministic background color from the username string. Use a simple hash of the string to select from a predefined palette of 8 colors:

```
palette: [
  "#6366f1",  // indigo
  "#8b5cf6",  // violet
  "#06b6d4",  // cyan
  "#10b981",  // emerald
  "#f59e0b",  // amber
  "#ef4444",  // red
  "#ec4899",  // pink
  "#14b8a6",  // teal
]

hash(username) → index → palette[index]
```

Simple hash: sum of char codes modulo palette length.

**Section 4 — Bottom Actions**
- Padding: 16px
- Border-top: `1px solid rgba(255,255,255,0.06)`
- Display: flex, flex-direction: column, gap: 8px

- **Theme Toggle:**
  - Row with icon + label + toggle switch
  - Icon: `lucide:moon` (dark) or `lucide:sun` (light)
  - Label: `"Dark mode"` — slate-400, 13px
  - Toggle: custom CSS toggle switch
  - Currently: dark mode is default. Toggle switches between dark and light Monaco theme only (full app theming is Phase 2)

- **Leave Room Button:**
  - Full width
  - Background: transparent
  - Border: `1px solid rgba(239, 68, 68, 0.3)`
  - Text: red-400, 14px
  - Icon: `lucide:log-out` 16px
  - Hover: Background `rgba(239, 68, 68, 0.08)`, border-color: red-400
  - Padding: 10px
  - Border-radius: 8px
  - onClick: disconnect socket, clear awareness, navigate to `/`

---

#### Editor Area (flex: 1)

**Background:** `#0a0a0f`  
**Display:** flex, flex-direction: column  

---

**Editor Toolbar (48px height)**
- Background: `#0f0f17`
- Border-bottom: `1px solid rgba(255,255,255,0.06)`
- Padding: 0 16px
- Display: flex, align-items: center, justify-content: space-between

Left side:
- File name pill: `"main.js"` — slate-300, 13px, monospace
  - Background: `rgba(255,255,255,0.06)`, padding: 4px 10px, border-radius: 6px

Center:
- Room name displayed: `"Room: devhive-f4a92c"` — slate-500, 13px, monospace
  - Subtle, not prominent

Right side (placeholder row, visually present but non-functional):
- Language indicator: `"JavaScript"` — slate-500, 12px
- Separator: `|` in slate-700
- Theme indicator: `"Dark"` or `"Light"` — slate-500, 12px
- These are static labels for now. No dropdown interaction in V2.

---

**Monaco Editor (fills remaining height)**
- `height: calc(100vh - 48px)` (toolbar height)
- Width: 100%
- Theme: `vs-dark` (default) or `vs` (light, controlled by theme toggle)
- Language: `javascript` (preserved from V1)
- Options to pass to Monaco:
  - `fontSize: 14`
  - `fontFamily: "'Geist Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace"`
  - `lineHeight: 22`
  - `minimap: { enabled: false }`
  - `scrollBeyondLastLine: false`
  - `smoothScrolling: true`
  - `cursorBlinking: 'smooth'`
  - `cursorSmoothCaretAnimation: 'on'`
  - `renderLineHighlight: 'line'`
  - `padding: { top: 16 }`
  - `fontLigatures: true`
- All Yjs bindings remain unchanged from V1
- All awareness bindings remain unchanged from V1

---

## 6. Component Hierarchy

```
App
├── Router (react-router-dom)
│   ├── Route "/" → <LandingPage />
│   ├── Route "/create" → <CreateRoomPage />
│   ├── Route "/join" → <JoinRoomPage />
│   └── Route "/room/:roomId" → <WorkspacePage />
│
├── <LandingPage />
│   ├── <Navbar />
│   └── <HeroSection />
│       ├── <BadgePill label="Real-time Collaboration" />
│       ├── Heading (JSX, no subcomponent)
│       ├── Subtext (JSX)
│       └── <CTAButtons />
│           ├── <Button variant="primary">Create Room</Button>
│           └── <Button variant="secondary">Join Room</Button>
│
├── <CreateRoomPage />
│   ├── <Navbar />
│   └── <AuthCard title="Create a Room">
│       ├── <RoomIdField value={roomId} readonly copyable />
│       ├── <TextInput label="Display Name" />
│       ├── <Button variant="primary">Create & Join Room</Button>
│       └── <BackLink />
│
├── <JoinRoomPage />
│   ├── <Navbar />
│   └── <AuthCard title="Join a Room">
│       ├── <TextInput label="Room ID" monospace />
│       ├── <TextInput label="Display Name" />
│       ├── <Button variant="primary">Join Room</Button>
│       └── <BackLink />
│
└── <WorkspacePage />
    ├── <Sidebar>
    │   ├── <SidebarLogo />
    │   ├── <RoomInfo roomId={roomId} />
    │   ├── <CollaboratorsList users={users} currentUser={username} />
    │   └── <SidebarActions>
    │       ├── <ThemeToggle />
    │       └── <LeaveRoomButton />
    └── <EditorArea>
        ├── <EditorToolbar roomId={roomId} theme={theme} />
        └── <CollaborativeEditor
              roomId={roomId}
              username={username}
              theme={theme}
            />
```

---

## 7. Component Responsibilities

### `<Navbar />`
- Renders DevHive logo + wordmark
- Renders "Join a Room" ghost button (navigates to `/join`)
- Used on Landing, Create, and Join pages only
- NOT used in Workspace (workspace has its own sidebar logo)
- Props: none

### `<HeroSection />`
- Renders badge pill, heading, subtext, CTA buttons
- Self-contained, no external props
- Handles navigation on button clicks via `useNavigate`

### `<AuthCard />`
- Wrapper card for Create and Join screens
- Props: `title` (string), `subtitle` (string), `children`
- Renders heading, subtitle, and card container around children

### `<RoomIdField />`
- Displays a read-only Room ID with copy button
- Props: `value` (string), `readonly` (boolean)
- Internal state: `copied` (boolean) for icon/text swap
- Handles copy via `navigator.clipboard.writeText`
- After 2000ms resets `copied` to false

### `<TextInput />`
- Reusable text input with label and error state
- Props: `label`, `placeholder`, `value`, `onChange`, `error` (string), `monospace` (boolean), `autoFocus` (boolean)
- Renders label above, input, error message below (conditionally)

### `<Button />`
- Reusable button component
- Props: `variant` (`"primary"` | `"secondary"` | `"ghost"` | `"danger"`), `loading` (boolean), `icon` (lucide component), `fullWidth` (boolean), `onClick`, `children`
- Handles loading spinner state internally when `loading` prop passed

### `<BackLink />`
- Simple back navigation link
- Props: `to` (path string, default `"/"`)

### `<Sidebar />`
- Full-height left panel of workspace
- Props: `roomId`, `users`, `currentUsername`, `theme`, `onThemeToggle`, `onLeave`
- Passes relevant data to child components

### `<SidebarLogo />`
- DevHive icon + wordmark
- No props, purely presentational

### `<RoomInfo />`
- Displays Room ID with copy functionality in sidebar
- Props: `roomId` (string)
- Same copy behavior as `<RoomIdField />`

### `<CollaboratorsList />`
- Renders list of connected users
- Props: `users` (array of `{ username: string }`), `currentUsername` (string)
- Generates avatar from username (color hash + initials)
- Marks current user with `"(You)"`

### `<SidebarActions />`
- Container for theme toggle and leave button
- Props: `theme`, `onThemeToggle`, `onLeave`

### `<ThemeToggle />`
- Toggle switch for dark/light Monaco theme
- Props: `value` (boolean), `onChange` (function)
- Controls only Monaco `theme` prop (not full app theme in V2)

### `<LeaveRoomButton />`
- Danger-styled button
- Props: `onClick`
- No confirmation dialog — immediate action

### `<EditorArea />`
- Right panel container
- Props: `roomId`, `username`, `theme`
- Renders toolbar and collaborative editor

### `<EditorToolbar />`
- 48px bar above Monaco
- Props: `roomId`, `theme`
- Static labels only in V2

### `<CollaborativeEditor />`
- Encapsulates ALL existing V1 collaboration logic
- Props: `roomId`, `username`, `theme`
- Internal to this component:
  - `ydoc` creation
  - `SocketIOProvider` setup
  - `MonacoBinding` setup
  - Awareness `setLocalStateField` and `on("change")` listener
  - `editorRef`, `initializedRef`, `bindingRef`, `syncReadyRef` refs
  - All cleanup on unmount
- Emits `onUsersChange(users)` callback to parent so sidebar can display users

**NOTE:** The collaboration logic from V1 `App.jsx` must be migrated AS-IS into `<CollaborativeEditor />`. Do not refactor the logic — only relocate it.

---

## 8. Route Structure

Install `react-router-dom` v6+.

```jsx
// main.jsx or App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'

<BrowserRouter>
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/create" element={<CreateRoomPage />} />
    <Route path="/join" element={<JoinRoomPage />} />
    <Route path="/room/:roomId" element={<WorkspacePage />} />
  </Routes>
</BrowserRouter>
```

### Route Parameters

- `/room/:roomId` — `roomId` is the room identifier string (e.g. `devhive-f4a92c`)
- `/join?room=devhive-f4a92c` — optional query param to pre-fill Room ID field

### Navigation State

When navigating to `/room/:roomId`, pass state:
```js
navigate(`/room/${roomId}`, { state: { username, roomId } })
```

In `WorkspacePage`, read:
```js
const { state } = useLocation()
const username = state?.username || localStorage.getItem('devhive_username')
```

### Route Guard (WorkspacePage)

```
On mount:
  if (!username) → navigate(`/join?room=${roomId}`, { replace: true })
```

---

## 9. State Management

No external state library required. Use React's built-in `useState`, `useRef`, `useEffect`, and React Router's `useNavigate`/`useLocation`.

### State Map by Component

#### `CreateRoomPage`
```js
const [roomId] = useState(() => generateRoomId())   // generated once on mount
const [username, setUsername] = useState('')
const [error, setError] = useState('')
const [copying, setCopying] = useState(false)
const [loading, setLoading] = useState(false)
```

#### `JoinRoomPage`
```js
const [roomId, setRoomId] = useState(searchParams.get('room') || '')
const [username, setUsername] = useState('')
const [errors, setErrors] = useState({ roomId: '', username: '' })
const [loading, setLoading] = useState(false)
```

#### `WorkspacePage`
```js
const [users, setUsers] = useState([])
const [theme, setTheme] = useState('dark')
// username and roomId from router state / localStorage / useParams
```

#### `CollaborativeEditor` (internal state — do not expose)
```js
// All refs from V1 preserved:
const editorRef = useRef(null)
const initializedRef = useRef(false)
const bindingRef = useRef(null)
const syncReadyRef = useRef(false)

// Yjs instances (module-level or ref):
// ydoc, yText, provider — same as V1
```

### localStorage Keys

| Key | Value | Purpose |
|-----|-------|---------|
| `devhive_username` | string | Persist display name across refreshes |

---

## 10. Backend Compatibility

### No Backend Changes Required

The V1 backend (`Backend/server.js`) is fully compatible with V2. All WebSocket and Yjs synchronization logic remains unchanged.

The only change is how the frontend routes to the room — in V1, room was passed via query string (`?room=name`). In V2, room is part of the URL path (`/room/:roomId`). The **room identifier passed to `SocketIOProvider` must remain the roomId string** regardless of how it's derived from the URL.

```js
// V1 (query string)
const roomId = new URLSearchParams(window.location.search).get('room')

// V2 (path param via react-router)
const { roomId } = useParams()

// The provider call is identical in both cases:
const provider = new SocketIOProvider(socketUrl, roomId, ydoc, { autoConnect: true })
```

### Backend Server Config (unchanged)

- Port: 3000
- CORS: all origins
- Health endpoint: `GET /health`
- YSocketIO handles all room-based sync automatically

---

## 11. Existing Functionality to Preserve

The following features from V1 must be fully preserved and must continue working without regression:

| Feature | Location | Preservation Method |
|---------|----------|-------------------|
| Real-time collaborative editing | `CollaborativeEditor` component | Move V1 logic verbatim |
| Yjs CRDT synchronization | `CollaborativeEditor` | Do not modify |
| `SocketIOProvider` connection | `CollaborativeEditor` | Do not modify |
| `MonacoBinding` setup | `CollaborativeEditor` | Do not modify |
| User awareness tracking | `CollaborativeEditor` → callback to `WorkspacePage` | Lift `users` state up |
| Monaco editor rendering | `CollaborativeEditor` | Do not modify |
| Window unload cleanup | `CollaborativeEditor` `useEffect` cleanup | Do not modify |
| `__devHiveTrace` logger | `CollaborativeEditor` | Do not modify |
| Backend health endpoint | Backend unchanged | No action needed |
| Backend Yjs room management | Backend unchanged | No action needed |

---

## 12. New Functionality

| Feature | Screen | Notes |
|---------|--------|-------|
| Landing page with hero section | `/` | New screen |
| Room ID auto-generation | `/create` | Client-side, no backend call |
| Copy Room ID with animation | `/create`, `/room/:roomId` sidebar | Shared behavior |
| Multi-screen routing | All | react-router-dom v6 |
| Direct URL join flow | `/room/:roomId` | Route guard redirect |
| Avatar color generation | Sidebar collaborators list | Deterministic hash |
| Theme toggle (Monaco only) | Workspace sidebar | Controls Monaco theme prop |
| Username persistence (localStorage) | Workspace | Prevents redirect loop on refresh |
| Professional dark UI design system | All screens | New CSS/Tailwind |
| Editor toolbar (static) | Workspace editor area | New layout element |

---

## 13. UI Component Specifications

### Color Tokens

Define these as Tailwind CSS custom theme values or CSS variables:

```css
:root {
  --bg-base: #0a0a0f;
  --bg-surface: #0f0f17;
  --bg-elevated: #14141e;
  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-default: rgba(255, 255, 255, 0.10);
  --border-strong: rgba(255, 255, 255, 0.16);
  --text-primary: #f1f5f9;      /* slate-100 */
  --text-secondary: #94a3b8;    /* slate-400 */
  --text-muted: #475569;        /* slate-600 */
  --accent-primary: #6366f1;    /* indigo-500 */
  --accent-hover: #818cf8;      /* indigo-400 */
  --accent-subtle: rgba(99, 102, 241, 0.12);
  --danger: #ef4444;            /* red-500 */
  --danger-subtle: rgba(239, 68, 68, 0.08);
  --success: #22c55e;           /* green-500 */
}
```

### Typography Scale

| Use | Size | Weight | Font |
|-----|------|--------|------|
| Page heading | 56px | 700 | Inter |
| Card heading | 28px | 600 | Inter |
| Section label | 11px | 500 | Inter (uppercase, tracked) |
| Body text | 15-16px | 400 | Inter |
| Caption/meta | 12-13px | 400 | Inter |
| Monospace (Room ID, code) | 13-15px | 400 | Geist Mono / Consolas |

### Font Loading

Add to `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Geist Mono: Include via npm (`geist` package) or Google Fonts if available, otherwise fall back to `'Fira Code', 'Cascadia Code', Consolas, monospace`.

### Border Radius Scale

| Element | Radius |
|---------|--------|
| Buttons | 8px |
| Inputs | 8px |
| Cards | 12px |
| Avatar circles | 50% |
| Presence dot | 50% |
| Pill/badge | 999px |
| Small badges | 6px |

### Input States

| State | Border | Background | Outline |
|-------|--------|------------|---------|
| Default | `rgba(255,255,255,0.10)` | `rgba(255,255,255,0.04)` | none |
| Hover | `rgba(255,255,255,0.16)` | `rgba(255,255,255,0.06)` | none |
| Focus | `rgba(99,102,241,0.6)` | `rgba(255,255,255,0.04)` | `0 0 0 3px rgba(99,102,241,0.12)` |
| Error | `rgb(239,68,68)` | `rgba(255,255,255,0.04)` | `0 0 0 3px rgba(239,68,68,0.12)` |
| Disabled | `rgba(255,255,255,0.06)` | `rgba(255,255,255,0.02)` | none |

---

## 14. Validation Rules

### Create Room Page

| Field | Rule | Error Message |
|-------|------|---------------|
| Display Name | Required, min 1 char after trim | `"Display name is required."` |
| Display Name | Max 32 chars | `"Display name must be under 32 characters."` |

Room ID field is read-only — no validation required.

### Join Room Page

| Field | Rule | Error Message |
|-------|------|---------------|
| Room ID | Required, min 1 char after trim | `"Room ID is required."` |
| Room ID | No spaces allowed | `"Room ID cannot contain spaces."` |
| Display Name | Required, min 1 char after trim | `"Display name is required."` |
| Display Name | Max 32 chars | `"Display name must be under 32 characters."` |

### Validation Timing

- Errors appear **on form submit attempt only** (not on blur or keystroke)
- Once an error is visible for a field, it clears as the user types in that field
- All fields validated simultaneously on submit

---

## 15. Animations & Transitions

### Global Transitions

All interactive elements use `transition: all 150ms ease` unless specified otherwise.

### Copy Button Animation

```
1. User clicks copy icon
2. Icon changes from lucide:copy to lucide:check
3. Icon color changes from slate-500 to indigo-400 (or green-500)
4. Duration: 150ms ease
5. After 2000ms timeout: icon and color revert
6. Revert transition: 150ms ease
```

No text label change required (icon swap is sufficient).

### Button Hover

```
- Background color transition: 150ms ease
- Primary: indigo-600 → indigo-500
- Secondary: transparent → rgba(255,255,255,0.06)
- Danger: transparent → rgba(239,68,68,0.08)
```

### Button Active

```
- transform: scale(0.98)
- transition: 100ms ease
```

### Button Loading State

```
1. onClick fires
2. Button immediately shows spinner (lucide:loader-2 with animate-spin class)
3. Button text changes to loading label (e.g. "Joining...")
4. Button is disabled (pointer-events: none)
5. On navigation, component unmounts — no need to reset
```

### Presence Dot Pulse

```css
@keyframes presence-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(0.85); }
}

.presence-dot {
  animation: presence-pulse 2s ease-in-out infinite;
}
```

### Input Focus Ring

```
- box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12)
- transition: box-shadow 150ms ease
```

### Page Transitions

No page transition animations in V2 (keep it fast and clean). Navigation is instant.

### Collaborator List Entry

When a new user appears in the collaborators list:
```
- Fade in: opacity 0 → 1
- Duration: 200ms ease
- No slide animation (keep it subtle)
```

---

## 16. Responsive Behavior

### Breakpoints

V2 is **desktop-first**. Mobile is not a primary use case for a collaborative code editor.

| Breakpoint | Width | Behavior |
|------------|-------|---------|
| Desktop (primary) | ≥1024px | Full layout as specified |
| Tablet | 768px–1023px | Sidebar collapses to icon-only, editor full width |
| Mobile | <768px | Show message: "DevHive works best on a desktop browser." |

### Tablet Sidebar Collapse

At tablet breakpoint (768px–1023px):
- Sidebar width reduces to 56px
- Only avatar icons visible (no text labels)
- Room ID hidden
- Logo reduced to icon only
- Leave Room button becomes icon-only
- A hover tooltip shows the user's name on avatar hover

### Mobile Fallback

At mobile breakpoint (<768px):
- Render a centered message instead of the workspace
- Text: `"DevHive is designed for desktop. Please open on a larger screen for the best experience."`
- DevHive logo above text
- This applies only to `/room/:roomId` — landing, create, and join pages should still be usable on mobile with stacked layouts

---

## 17. Accessibility Requirements

### Keyboard Navigation

- All interactive elements reachable via Tab
- Tab order: logical, top-to-bottom, left-to-right
- Enter key submits forms
- Escape key does NOT dismiss anything in V2 (no modals)

### Focus Indicators

- All focusable elements must have visible focus ring
- Use `focus-visible` CSS pseudo-class to show ring only on keyboard navigation
- Ring: `0 0 0 3px rgba(99, 102, 241, 0.5)` (indigo)

### ARIA Labels

| Element | ARIA |
|---------|------|
| Copy button | `aria-label="Copy Room ID"` |
| Leave Room button | `aria-label="Leave Room"` |
| Theme toggle | `aria-label="Toggle theme"`, `role="switch"`, `aria-checked={isDark}` |
| Presence dot | `aria-hidden="true"` |
| Avatar circle | `aria-label="{username}'s avatar"` |
| Collaborator list | `role="list"`, each item `role="listitem"` |

### Color Contrast

- All text meets WCAG AA (4.5:1 minimum for normal text)
- slate-400 on dark backgrounds: verified ✓
- Indigo-400 on dark backgrounds: verified ✓
- Red-400 on dark backgrounds: verified ✓

### Screen Reader

- Page titles: set `document.title` appropriately
  - Landing: `"DevHive — Code Together"`
  - Create: `"Create Room — DevHive"`
  - Join: `"Join Room — DevHive"`
  - Workspace: `"Room {roomId} — DevHive"`
- Form labels are explicit `<label>` elements with `htmlFor` pointing to input `id`
- Error messages use `role="alert"` so screen readers announce them immediately

---

## 18. Theme System

### V2 Scope

V2 theme toggle controls **only Monaco Editor theme**:
- `isDark: true` → Monaco theme: `vs-dark`
- `isDark: false` → Monaco theme: `vs`

The rest of the application remains dark in V2 regardless of toggle state.

### Full App Theme (Phase 2 / Future)

Reserved for Phase 2. When implemented:
- CSS variables defined in `:root` for dark and `[data-theme="light"]` for light
- `localStorage` key `devhive_theme` persists preference
- Body `data-theme` attribute toggled

### Monaco Theme

Pass to `<Editor>` component as `theme` prop:
```jsx
<Editor theme={isDark ? 'vs-dark' : 'vs'} />
```

---

## 19. Future Extensibility

The following capabilities are explicitly NOT in V2 but must not be architecturally blocked:

| Future Feature | Design Consideration |
|----------------|---------------------|
| Cursor presence markers in editor | `y-monaco` supports this — add `MonacoBinding` awareness styling later |
| Multiple language support | Language stored in state — make it a prop to `<CollaborativeEditor>` |
| Code execution (Run Code) | Toolbar has placeholder slot for "Run" button |
| Multi-file system | Workspace layout supports a second left panel for file tree |
| Persistent rooms (DB) | Backend can add Redis/Postgres without changing socket contract |
| Authentication | Route guards already exist — extend to check auth token |
| Room listing / discovery | Add `/rooms` route and backend endpoint |
| In-editor chat | Sidebar has space for a chat panel below collaborators |
| Full light mode | CSS variable system structured to support this |

---

## 20. Implementation Phases

### Phase 1 — Foundation (Do First)

1. Install `react-router-dom` in Frontend
2. Restructure `Frontend/src/` folder (see Section 25)
3. Create CSS variable tokens in `index.css` or `App.css`
4. Add Inter font to `index.html`
5. Implement `<Button>` component
6. Implement `<TextInput>` component
7. Implement `<Navbar>` component
8. Implement `<AuthCard>` component
9. Implement `<BackLink>` component

### Phase 2 — Screens

10. Build `<LandingPage>`
11. Build `<CreateRoomPage>` with Room ID generation
12. Build `<JoinRoomPage>`
13. Wire up routing between all three pages

### Phase 3 — Workspace

14. Build `<WorkspacePage>` layout (sidebar + editor area shell)
15. Build `<Sidebar>` with all sub-sections
16. Build `<EditorToolbar>`
17. **Migrate existing V1 collaboration logic** into `<CollaborativeEditor>` — this is a relocation, not a rewrite
18. Wire `users` state from `<CollaborativeEditor>` to `<Sidebar>` via callback
19. Implement theme toggle (Monaco theme only)
20. Implement Leave Room flow

### Phase 4 — Polish

21. Implement copy animations on all copy buttons
22. Implement presence dot pulse animation
23. Implement avatar color generation
24. Implement username persistence in localStorage
25. Implement route guard on `/room/:roomId`
26. Implement pre-fill on `/join?room=`
27. Set page titles per route
28. Add ARIA attributes
29. Test all keyboard navigation paths

### Phase 5 — QA

30. Verify V1 collaboration still works end-to-end
31. Test multi-user scenario (two browser tabs)
32. Test refresh in workspace (should not lose room)
33. Test direct URL navigation to `/room/:roomId`
34. Test Leave Room clears awareness and navigates correctly
35. Cross-browser test (Chrome, Firefox, Safari)

---

## 21. Acceptance Criteria

### Landing Page
- [ ] Page loads at `/` with hero section visible
- [ ] "Create Room" navigates to `/create`
- [ ] "Join Room" navigates to `/join`
- [ ] Navbar "Join a Room" button navigates to `/join`
- [ ] Page title is `"DevHive — Code Together"`

### Create Room Page
- [ ] Room ID is auto-generated on page load, never changes on re-render
- [ ] Room ID field is read-only (user cannot type in it)
- [ ] Copy button copies Room ID to clipboard
- [ ] Copy icon changes to check mark for 2 seconds then reverts
- [ ] Submitting with empty Display Name shows error inline
- [ ] Valid submit navigates to `/room/:roomId`
- [ ] Username is saved to `localStorage`

### Join Room Page
- [ ] `?room=` query param pre-fills Room ID field
- [ ] Submitting with empty Room ID shows error
- [ ] Submitting with empty Display Name shows error
- [ ] Valid submit navigates to `/room/:roomId`
- [ ] Username is saved to `localStorage`

### Workspace
- [ ] Entering workspace without username redirects to `/join?room=:roomId`
- [ ] Room ID visible in sidebar with copy button
- [ ] Connected users appear in sidebar within 2 seconds of joining
- [ ] Current user has `"(You)"` label
- [ ] Monaco editor loads and is editable
- [ ] Real-time collaboration works (edit in tab A appears in tab B)
- [ ] Leave Room navigates to `/`
- [ ] Theme toggle changes Monaco theme between dark and light
- [ ] Refreshing workspace does not redirect if username in localStorage

### Overall
- [ ] No console errors on any screen in production build
- [ ] Backend receives no breaking changes
- [ ] All V1 collaboration features work identically

---

## 22. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Migrating V1 logic into new component breaks Yjs sync | Medium | High | Copy logic verbatim first. Only refactor after confirming sync works. |
| `react-router-dom` URL param changes break provider room mapping | Medium | High | Explicitly test that `useParams().roomId` produces same string as V1 query param |
| Font loading adds render delay | Low | Low | Use `font-display: swap`, preconnect link in head |
| localStorage `devhive_username` persists stale username | Low | Medium | Clear on Leave Room click |
| Room ID collision (two rooms get same ID) | Very Low | Medium | 6-char alphanumeric = 36^6 = ~2.2 billion combinations. Acceptable for V2. |
| Monaco editor initialization race condition | Low | Medium | Preserved from V1 — `initializedRef` guards this already |

---

## 23. Edge Cases

| Scenario | Expected Behavior |
|----------|-----------------|
| User navigates directly to `/room/devhive-abc` with no username | Redirect to `/join?room=devhive-abc` |
| User refreshes workspace page | Check localStorage for username, skip redirect |
| User leaves and rejoins same room | New awareness entry created, editor content persists (Yjs in-memory, server still running) |
| Two users submit same Display Name | Both allowed — no uniqueness constraint on display names |
| User opens Create Room twice in same browser | New Room ID generated each time — previous IDs are orphaned but harmless |
| Backend server restarts mid-session | Yjs document lost, editor clears. User sees blank editor. No error message in V2 (acceptable known limitation) |
| User types Room ID with leading/trailing spaces in Join | Trim input value before validation and submission |
| Very long display name (e.g. 50+ chars) | Max 32 chars enforced by validation |
| Copy fails (no clipboard permission) | Silently fail — do not show error. Browser will handle permission prompts natively. |
| Network drops during session | Socket.io handles reconnection automatically. Yjs will re-sync on reconnect. |

---

## 24. Migration Strategy

### From V1 to V2

V1 has a single-file architecture (`App.jsx` handles everything). V2 splits this into proper components and routes.

**Step-by-step migration:**

1. Do NOT delete or modify V1 `App.jsx` until V2 is fully working in parallel
2. Create new folder structure (see Section 25)
3. Build all new components from scratch alongside V1
4. Extract collaboration logic from V1 `App.jsx` into `<CollaborativeEditor>` — copy entire relevant `useEffect`, refs, and event handler blocks
5. Test `<CollaborativeEditor>` in isolation with hardcoded `roomId` and `username` props
6. Once verified, wire it into `<WorkspacePage>`
7. Only after full E2E test passes, remove V1 `App.jsx` logic (or archive it)

### Backend — No Migration Required

Backend is fully compatible. No changes needed.

---

## 25. File & Folder Impact

### Frontend — New Structure

```
Frontend/src/
├── components/
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── TextInput.jsx
│   │   ├── AuthCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── BackLink.jsx
│   │   └── RoomIdField.jsx
│   └── workspace/
│       ├── Sidebar.jsx
│       ├── SidebarLogo.jsx
│       ├── RoomInfo.jsx
│       ├── CollaboratorsList.jsx
│       ├── SidebarActions.jsx
│       ├── ThemeToggle.jsx
│       ├── LeaveRoomButton.jsx
│       ├── EditorArea.jsx
│       ├── EditorToolbar.jsx
│       └── CollaborativeEditor.jsx
├── pages/
│   ├── LandingPage.jsx
│   ├── CreateRoomPage.jsx
│   ├── JoinRoomPage.jsx
│   └── WorkspacePage.jsx
├── utils/
│   ├── generateRoomId.js       // Room ID generation function
│   ├── avatarColor.js          // Username → avatar color hash
│   └── clipboard.js            // Copy to clipboard helper
├── App.jsx                     // Router setup only (no logic)
├── App.css                     // Tailwind directives + CSS variables
└── main.jsx                    // Entry point (unchanged)
```

### Frontend — New Dependencies to Install

```bash
npm install react-router-dom
```

No other new dependencies required.

### Frontend — Files to Remove/Archive

- `Frontend/src/App/App.jsx` — archive after migration complete, do not delete immediately

### Backend — No Changes

```
Backend/server.js               // Unchanged
Backend/package.json            // Unchanged
```

---

## 26. Development Order

Follow this exact order to minimize rework and catch integration issues early:

```
Step  1  Install react-router-dom
Step  2  Create new folder structure (pages/, components/, utils/)
Step  3  Add CSS variables to App.css
Step  4  Add Inter font to index.html
Step  5  Create utils/generateRoomId.js
Step  6  Create utils/avatarColor.js
Step  7  Create utils/clipboard.js
Step  8  Build Button.jsx
Step  9  Build TextInput.jsx
Step 10  Build AuthCard.jsx
Step 11  Build Navbar.jsx
Step 12  Build BackLink.jsx
Step 13  Build RoomIdField.jsx
Step 14  Build LandingPage.jsx
Step 15  Build CreateRoomPage.jsx
Step 16  Build JoinRoomPage.jsx
Step 17  Set up Router in App.jsx
Step 18  Test all three pages render and navigate correctly
Step 19  Build SidebarLogo.jsx
Step 20  Build RoomInfo.jsx
Step 21  Build CollaboratorsList.jsx
Step 22  Build ThemeToggle.jsx
Step 23  Build LeaveRoomButton.jsx
Step 24  Build SidebarActions.jsx
Step 25  Build Sidebar.jsx (assembles sidebar sub-components)
Step 26  Build EditorToolbar.jsx
Step 27  Build CollaborativeEditor.jsx (migrate V1 logic here)
Step 28  Test CollaborativeEditor in isolation — verify Yjs sync works
Step 29  Build EditorArea.jsx
Step 30  Build WorkspacePage.jsx (assembles sidebar + editor area)
Step 31  Wire users callback from CollaborativeEditor → WorkspacePage → Sidebar
Step 32  Implement route guard on WorkspacePage
Step 33  Implement localStorage username persistence
Step 34  Implement theme toggle wiring
Step 35  Implement Leave Room flow
Step 36  Implement copy animations (RoomIdField + RoomInfo)
Step 37  Set document.title per route
Step 38  Add ARIA attributes
Step 39  Full E2E test: create room → join from another tab → collaborate
Step 40  Build & verify production bundle works from Backend/Public
```

---

*End of DevHive V2 Specification — Version 2.0*  
*This document is complete. Implementation may begin at Step 1 of Section 26.*
