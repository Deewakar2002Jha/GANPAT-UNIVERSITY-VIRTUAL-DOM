# ⚛️ ReactViz — Virtual DOM & Reconciliation Algorithm Demo

[![Live Demo](https://img.shields.io/badge/Live-Demo-00C853?style=for-the-badge)](https://guni-virtual-dom.netlify.app/)
[![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge\&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-purple?style=for-the-badge\&logo=vite)](https://vitejs.dev/)

> An interactive classroom animation tool for teaching React internals.
> Built for BCA / CS students studying React Unit 1.

### 🌐 Live Demo

👉 **https://guni-virtual-dom.netlify.app/**


# ⚛️ ReactViz — Virtual DOM & Reconciliation Algorithm Demo

> An interactive classroom animation tool for teaching React internals.
> Built for BCA / CS students studying React Unit 1.

---

## 📌 What This Project Does

ReactViz is a **single-page educational animation app** that visually demonstrates how React updates the UI — step by step — from a state change all the way to a Real DOM patch.

Students can **see**, not just read about:

- How the Virtual DOM is built
- How React diffs old vs new trees (Reconciliation Algorithm / React Fiber)
- Why only the changed node updates in the Real DOM

---

## 🎯 Learning Objectives

By the end of the demo, a student will understand:

1. React never directly touches the Real DOM on state change
2. A new Virtual DOM snapshot is created on every `setState`
3. The Diffing Algorithm compares old and new trees node by node
4. Only the changed nodes are patched into the browser DOM
5. This is what makes React fast — minimal, surgical DOM updates

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Fast dev bundler |
| Framer Motion | All animations |
| Plain CSS | Styling (no UI lib) |

---

## 📁 Project Structure

```
reactviz/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── StatePanel.jsx          # Left — shows component state
│   │   ├── VirtualDOMPanel.jsx     # Center — shows Virtual DOM tree
│   │   ├── RealDOMPanel.jsx        # Right — shows browser DOM output
│   │   ├── DiffView.jsx            # Step 3 — node-by-node diff animation
│   │   ├── ArrowConnector.jsx      # Animated SVG arrows between panels
│   │   ├── StepControls.jsx        # Prev / Next step buttons
│   │   ├── ManualMode.jsx          # Toggle — student-controlled diff
│   │   └── ExplanationBar.jsx      # Bottom label for current step
│   ├── App.jsx                     # Root — step state + layout
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

### Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/your-username/reactviz.git
cd reactviz

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open your browser at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎬 Animation Steps — Classroom Walkthrough

### Step 1 — Initial Render

```
Component State
      |
      ↓  (animated arrow)
Virtual DOM
      |
      ↓  (animated arrow)
Real DOM
```

**What's shown:**
- State: `{ count: 0 }`
- Virtual DOM tree: `<App> → <div> → <h1>Count: 0</h1> + <button>`
- Real DOM output: browser renders `Count: 0`

**Label:** *"On first render, React builds a Virtual DOM and paints it to the Real DOM."*

---

### Step 2 — State Change

Student clicks **"Increase Count"** inside the demo.

**What's shown:**
- Left panel: `count: 0` ~~strikethrough~~ → `count: 1` (typewriter fade)
- Center: Old VDom (dimmed) side-by-side New VDom (bright)
- `<h1>` node in new tree glows amber ⭐

**Label:** *"React creates a new Virtual DOM snapshot — it does NOT touch the Real DOM yet."*

---

### Step 3 — Reconciliation / Diffing

React Fiber walks both trees node by node.

```
<App>          ✅ Same
  <div>        ✅ Same
    <h1>       ⚡ CHANGED  (Count:0 → Count:1)
    <button>   ✅ Same
```

**What's shown:**
- Nodes animate in one by one (0.4s stagger)
- Unchanged = grey, no animation
- Changed = amber pulse glow + ⭐ "Changed" badge
- Below tree: animated flowchart

```
Diff Algorithm → Find Changes → Minimal DOM Patch
```

**Label:** *"React Fiber walks both trees and finds only what changed. This is the Reconciliation Algorithm."*

---

### Step 4 — Real DOM Update

**What's shown:**
- Right panel: `<h1>Count: 0</h1>` fades out
- `<h1>Count: 1</h1>` fades in with green flash border
- All other nodes remain static (visually proving only `<h1>` changed)

**Label:** *"Only the changed node is patched in the Real DOM. No full re-render."*

---

## 🔄 Manual Diff Mode

Toggle **"Manual Diff Mode"** in the top bar.

Students can type their own content:

```
Old UI:  [ Hello        ]
New UI:  [ Hello React  ]
```

Hit **"Run Reconciliation"** → the app highlights exactly what changed and animates the diff + DOM patch.

Great for classroom Q&A: *"What do you think React will update here?"*

---

## 🎨 Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--bg-base` | `#0d1117` | Page background |
| `--bg-card` | `#161b22` | Panel cards |
| `--border` | `#30363d` | Card borders |
| `--accent-blue` | `#58a6ff` | Arrows, active step, links |
| `--accent-amber` | `#f0a500` | Changed nodes, diff highlight |
| `--accent-green` | `#3fb950` | Real DOM update flash |
| `--text-primary` | `#e6edf3` | Main text |
| `--text-muted` | `#8b949e` | Labels, captions |
| `--font-code` | `JetBrains Mono` | Code blocks, tree nodes |
| `--font-ui` | `Inter` | Labels, buttons |

---

## 🧩 Key Animation Specs (Framer Motion)

| Element | Animation |
|---|---|
| Arrows (State → VDom → DOM) | `pathLength` draw 0 → 1, staggered 0.3s |
| Changed node highlight | `scale: 1 → 1.05` + amber `boxShadow` pulse loop |
| Old VDom → New VDom swap | `opacity` + `y` cross-fade |
| Real DOM update flash | Green border `opacity` flash, 600ms |
| Step transitions | `AnimatePresence` with opacity + y slide |
| Node-by-node diff scan | `staggerChildren: 0.4s` on tree container |

---

## 📚 Concept Reference

### What is the Virtual DOM?

The Virtual DOM is a **lightweight JavaScript object** that mirrors the structure of the Real DOM. React keeps this in memory and uses it to calculate the minimum number of changes needed before touching the browser.

### What is Reconciliation?

Reconciliation is React's algorithm for comparing the **old Virtual DOM** with the **new Virtual DOM** after a state change. React Fiber is the engine that runs this comparison efficiently using a priority-based, interruptible process.

### Why does this matter?

Direct DOM manipulation is slow. By batching changes and only patching what's different, React keeps UIs fast even with complex state.

---

## 🧑‍🏫 Classroom Usage Tips

- Use **Step 1 → Step 4** in order during lecture
- Pause at **Step 3** and ask: *"Which node do you think changed?"*
- Use **Manual Diff Mode** for a live Q&A exercise
- Project on a wide screen — the 3-column layout works best at 1280px+
- Works on tablet (768px) for individual student exploration

---

## 🤝 Contributing

Pull requests welcome. Please open an issue first to discuss what you'd like to change.

---

## 📄 License

MIT © 2024 — Free to use for educational purposes.

---

> **"React does not directly update the DOM. It creates a new Virtual DOM, compares it with the previous one, and updates only the required changes."**
