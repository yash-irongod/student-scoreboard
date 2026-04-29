# React Student Scoreboard

A premium, interactive student scoreboard built with React (Vite) and pure CSS. This application allows users to view, add, and dynamically update student scores, featuring a sleek "Academic Terminal" cyberpunk aesthetic with dynamic pass/fail indicators.

## 🎯 Features

- **Component-Based Architecture**: Built using clean, functional React components (`Header`, `StudentTable`, `StudentRow`, `AddStudentForm`).
- **Dynamic State Management**: Centralized state handles adding new students and live score updates.
- **Pass/Fail Logic**: Automatically calculates status (Pass >= 40, Fail < 40) and applies conditional styling.
- **Real-time Statistics**: Calculates total students, passed students, and average score on the fly.
- **Premium UI**: Styled completely from scratch using Pure CSS—no Tailwind or external libraries. Features custom neon text-shadows, grid backgrounds, and micro-animations.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd student-scoreboard
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit the local server address (usually `http://localhost:5173` or `http://localhost:5175`).

## 🛠️ Built With

- **React** - UI framework (via Vite)
- **JavaScript (JSX)** - Logic and component structure
- **Pure CSS** - Custom styling and theming

## 📝 Assignment Requirements Fulfilled

- [x] Initialized using Vite
- [x] Functional components only
- [x] Pure CSS only (No Tailwind)
- [x] Add Student functionality (clears upon submission)
- [x] Update Score functionality dynamically updates UI
- [x] Pass/Fail conditional rendering (Green for pass, Red for fail)
