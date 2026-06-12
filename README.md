# AreaHustle — Standalone Pitch Workspace

This is a standalone, self-contained workspace containing only the refined investor pitch presentation and all related documentation for the YPIT Hackathon 2026.

## Folder Structure

```
pitch-standalone/
├── docs/                      # Presentation strategies & script
│   ├── INDEX.md               # Documentation directory index
│   ├── PITCH_DECK_V3.md       # Slide outlines
│   ├── PITCH_STRATEGY.md      # Pitching best practices
│   └── talk_track.md          # 5-minute slide-by-slide scripts & times
├── src/                       # Frontend presentation application
│   ├── main.tsx               # App entrypoint
│   ├── App.tsx                # Pitch deck container & key navigation
│   └── components/
│       └── pitch/             # Individual slide components and styles
├── index.html                 # App HTML wrapper
├── vite.config.ts             # Vite build configurations
├── tsconfig.json              # TypeScript definitions
└── package.json               # Lightweight node package setup
```

## Running the Pitch Deck

To launch the interactive presentation deck locally:

1. Navigate to this directory in your terminal:
   ```bash
   cd pitch-standalone
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the URL displayed in the terminal (usually `http://localhost:5173`).

### Keyboard Controls
- **Arrow Down (↓) / Spacebar:** Go to the next slide.
- **Arrow Up (↑):** Go to the previous slide.
- **Dots Navigation (on the right):** Click any dot to jump directly to that slide.
