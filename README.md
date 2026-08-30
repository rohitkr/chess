# Custom React Chess

A lightweight, high-performance **interactive chess board engine** built using React and TypeScript. This project features custom matrix state-management rules, collision boundaries, and strict positional validation for two Kings.

## 🚀 Key Features

* **Board-Centric Matrix Architecture:** Built using an industry-standard `(string | null)[][]` 2D array matrix state rather than relying on piece-centric position hooks.
* **Proximity Collision Detection:** Real-time distance evaluation loops enforce the official rule that **Kings cannot enter adjacent spaces** (the enemy King's territory ring).
* **Pure Mathematical Validation:** Uses coordinate grid delta math (`Math.abs()`) to limit piece vectors rather than heavy DOM lookups.
* **TypeScript Type-Safe:** Fully typed with custom generic matrix signatures to eliminate silent mutation and indexing bugs.
* **Optimized Rendering Loop:** Uses structural matrix `.map()` sweeps paired with coordinate-locked key identifiers.

## 🛠️ Tech Stack

* **Framework:** React 18+ (Functional Components with Hooks)
* **Language:** TypeScript (Strict Type Checking)
* **Styling:** Dynamic Flexbox & Inline CSS Matrix Mapping
* **Assets:** Custom Unicode Chess Asset Key Map

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/rohitkr/chess.git
   cd react-chess-grid
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm start
   ```

## 🏗️ State Structure Preview

The engine avoids cluttering state by tracking what exists in each coordinate square using short, identifiable string tags:

```typescript
const board = [
  ["WR", "WN", "WB", "WK", "WQ", "WB", "WN", "WR"],
  ["WP", "WP", "WP", "WP", "WP", "WP", "WP", "WP"],
  [null, null, null, null, null, null, null, null],
  // ...empty grid fields
  ["BR", "BN", "BB", "BK", "BQ", "BB", "BN", "BR"]
];
```

## 📜 Future Roadmap

- [ ] Implement move-destination visual highlighting indicators.
- [ ] Add vector constraints for **Pawns** (Forward steps vs. diagonal captures).
- [ ] Implement step vector loops for **Knights** and sliding path pieces (Rooks/Bishops).
- [ ] Build a structural "Turn Tracker" banner UI element.
