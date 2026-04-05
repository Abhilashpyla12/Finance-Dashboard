# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

# 💰 Finance Dashboard UI

## 📌 Overview

This project is a **Finance Dashboard UI** built using **React + TypeScript + Vite**.
It allows users to track financial activity, analyze spending patterns, and manage transactions through an interactive and responsive interface.

The goal of this project is to demonstrate frontend skills including **UI design, state management, and component architecture**, rather than backend integration.

---

## 🚀 Features

### 📊 Dashboard Overview

- Summary cards:
  - Total Balance
  - Total Income
  - Total Expenses

- 📈 Balance trend over time (Line Chart)
- 🥧 Spending breakdown by category (Pie Chart)

---

### 💳 Transactions Management

- View all transactions with:
  - Date
  - Category
  - Amount
  - Type (Income/Expense)

- Features:
  - 🔍 Search (with debounce)
  - 🎯 Filter (Income / Expense / All)
  - ↕️ Sort (Date / Amount)
  - 📄 Pagination
  - 📤 Export to CSV

---

### 👤 Role-Based UI (Frontend Simulation)

- **Viewer**
  - Can only view transactions

- **Admin**
  - Can add, edit, and delete transactions

Role switching is implemented via a dropdown.

---

### 📌 Insights Section

Provides useful financial insights:

- Top spending category
- Savings calculation
- Expense ratio
- Last transaction details

---

### 🧠 State Management

State is handled using React hooks:

- `useState` for UI and data state
- `useMemo` for derived data (filters, charts, insights)
- `useEffect` for:
  - Local storage sync
  - Debounced search

---

### 💾 Data Persistence

- Transactions are stored in **localStorage**
- Data persists across page reloads

---

### 🎨 UI/UX Highlights

- Responsive design (mobile + desktop)
- Clean and minimal UI
- Handles empty states gracefully
- Smooth hover interactions

---

## 🛠️ Tech Stack

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Recharts** (for data visualization)

---

## 📂 Project Structure

```
src/
│── components/
│   ├── card.tsx
│   ├── charts.tsx
│   ├── insights.tsx
│   ├── transactionsListComponent.tsx
│   ├── modals/
│   └── sideBarItem.tsx
│
│── pages/
│   └── dashboard.tsx
│
│── constants/
│── types/
│── App.tsx
```

---

## ⚙️ Setup Instructions

1. Clone the repository:

```bash
git clone <your-repo-url>
cd finance-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open in browser:

```
http://localhost:5173
```

---

## ✨ Optional Features Implemented

- CSV Export
- Local Storage Persistence
- Debounced Search
- Pagination
- Role-based UI behavior

---

## 📈 Evaluation Criteria Coverage

| Criteria            | Implementation                            |
| ------------------- | ----------------------------------------- |
| Design & Creativity | Clean UI with cards, charts, and insights |
| Responsiveness      | Mobile + desktop support                  |
| Functionality       | Transactions, charts, filtering, RBAC     |
| UX                  | Simple navigation and interactions        |
| Technical Quality   | Modular components, reusable logic        |
| State Management    | Efficient use of hooks                    |
| Documentation       | This README                               |
| Attention to Detail | Empty states, debounce, pagination        |

---

## 🧠 Approach

The application is structured into reusable components with a focus on:

- Separation of concerns
- Performance optimization using memoization
- Clean and readable UI

All financial calculations (balance, insights, charts) are derived from a single source of truth: **transactions state**.

---

## 📬 Notes

- This is a frontend-only project using mock/local data
- No backend or authentication is implemented
- Designed for demonstration and evaluation purposes

---

## 🙌 Author

**Abhi**

---
