# NEXUS ACADEMY

A student performance dashboard built with React 19 and pure CSS.

Track scores, analyze class performance, and manage student records — with a dark sci-fi interface designed entirely from scratch.

---

## Features

- **Student Management** — Add, edit, and delete students with real-time updates
- **CSV Import/Export** — Paste bulk data or download ranked reports
- **Analytics Dashboard** — Mean, median, pass rate, and grade distribution
- **Data Visualization** — Animated SVG donut gauge and horizontal bar charts
- **8-Tier Grading** — S, A+, A, B, C, D, E, F with unique colors per tier
- **Search, Sort & Filter** — By name, score, or grade with pass/fail filtering
- **Configurable Pass Threshold** — Adjust the pass mark dynamically
- **Toast Notifications** — Success, error, info, and warning with auto-dismiss
- **LocalStorage Persistence** — Data survives page refresh
- **Live Clock** — Real-time HH:MM:SS display
- **Responsive Layout** — Works across desktop, tablet, and mobile

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Build tooling |
| Pure CSS | All styling (1800+ lines) |
| SVG | Charts and gauges |
| LocalStorage | Data persistence |

No Tailwind. No chart libraries. No animation frameworks. Everything from scratch.

## Project Structure

```
src/
├── App.jsx                    # Main app — state, handlers, layout
├── index.css                  # Design system (tokens, glass, animations)
├── main.jsx                   # Entry point
│
├── components/
│   ├── Header.jsx             # Branding, live clock, status chips, export
│   ├── StatCards.jsx           # 6 animated KPI cards with count-up
│   ├── PerformanceGauge.jsx   # SVG donut pass-rate gauge
│   ├── PerformanceChart.jsx   # Grade distribution bar chart
│   ├── SearchFilter.jsx       # Search, filter pills, sort, threshold
│   ├── StudentTable.jsx       # Sortable data table
│   ├── StudentRow.jsx         # Row with avatar, score bar, grade badge
│   ├── AddStudentForm.jsx     # Manual entry + CSV import mode
│   ├── Toast.jsx              # Notification system
│   └── Footer.jsx             # Status bar
│
├── hooks/
│   ├── useLocalStorage.js     # Persistent state hook
│   └── useToast.js            # Notification queue hook
│
└── utils/
    └── grades.js              # Grade tiers, stats, CSV parsing
```

## Getting Started

```bash
# Clone the repo
git clone https://github.com/your-username/student-scoreboard.git

# Navigate to project
cd student-scoreboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

## Design Details

The UI uses a layered approach to create depth:

- **Background** — Animated aurora gradients with a fading grid pattern overlay
- **Glass panels** — `backdrop-filter: blur(24px)` with pulsing glow and HUD corner brackets
- **Typography** — Orbitron (display), Inter (body), JetBrains Mono (data)
- **Animations** — Panel breathing, scan-line hover sweep, staggered row entrance, gradient text shimmer, gauge draw-in, bar chart growth
- **Polish** — Film-grain noise texture, custom selection color, tabular-nums, hidden spinners, focus-visible rings, mobile touch feedback

## License

MIT
