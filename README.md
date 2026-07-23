# 🌗 Theme Context Application

A modern React application that demonstrates the implementation of the **Context API** for global theme management. Users can switch between **Light Mode** and **Dark Mode**, and their preference is automatically saved using **localStorage**.

---

## 📌 Project Overview

This project was developed to understand and practice React Context API. Instead of passing props through multiple components (Prop Drilling), the application uses a global Theme Context that provides theme-related data and functionality to every component.

---

## 🚀 Features

- 🌞 Light Mode
- 🌙 Dark Mode
- 🔄 Toggle Theme from any component
- 💾 Theme persistence using Local Storage
- ⚡ Optimized Context using `useMemo`
- ⚡ Optimized event handler using `useCallback`
- 📱 Responsive Design
- 🎨 Dynamic UI based on active theme
- 🧩 Clean Component Architecture

---

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- CSS3
- React Context API
- React Hooks
- Local Storage
- Vite

---

## 📂 Folder Structure

```text
src/
│
├── components/
│   ├── Header.jsx
│   ├── ThemeCard.jsx
│   └── ThemeToggle.jsx
│
├── context/
│   └── ThemeContext.jsx
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## ⚙️ React Concepts Used

- Context API
- createContext()
- Provider
- useContext()
- useState()
- useEffect()
- useMemo()
- useCallback()
- Functional Components
- Component Composition
- Conditional Rendering
- Dynamic Class Names
- Local Storage

---

## 🧠 Application Flow

```text
Application Start
        │
        ▼
ThemeProvider
        │
        ▼
Theme Context Created
        │
        ▼
App Component
        │
        ├── Header
        ├── Theme Card
        │       │
        │       └── Theme Toggle Button
        │
        ▼
User Clicks Toggle
        │
        ▼
Theme Updated
        │
        ▼
Local Storage Updated
        │
        ▼
UI Re-rendered
```

---

## 💻 Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into project folder

```bash
cd theme-context-app
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

---

## 📸 Preview

- Responsive Layout
- Light Theme
- Dark Theme
- Theme Persistence

---

## 🎯 Learning Outcomes

This project helped in understanding:

- Global State Management
- React Context API
- Performance Optimization using useMemo
- Performance Optimization using useCallback
- Local Storage Integration
- React Hooks
- Responsive UI Development

---

## 👨‍💻 Author

**Mohsin Hayat**

BS Software Engineering

React Learning Journey 🚀

# Theme-Context-Application-React-
