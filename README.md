# 💱 Currency Converter

A clean, modern, and responsive **Currency Converter** built using React, Vite, and Tailwind CSS. This application allows users to convert currencies from around the world using real-time exchange rates with a simple and intuitive interface.

# Live Link : 

## ✨ Features

- **Live Exchange Rates:** Fetches up-to-date currency exchange rates using the Currency API.
- **One-Click Swap:** Instantly swaps the selected From and To currencies along with their amounts.
- **Reusable Input Component:** Uses a single, reusable and accessible `InputBox` component for both currency fields.
- **Clean Decimal Formatting:** Rounds converted values neatly for better readability.
- **Glassmorphism UI:** Modern interface featuring translucent backgrounds, blur effects, and a clean card layout.
- **Responsive Design:** Works smoothly across different screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI development |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive design |
| JavaScript | Application logic |
| Currency API | Fetching exchange rates |

**React Hooks Used:**
- `useState` – Managing application state.
- `useEffect` – Handling API-related side effects.
- `useId` – Generating unique IDs for accessible components.
- Custom Hook – `useCurrencyInfo` for fetching exchange rates.

## 📂 Project Structure

```text
currencyconverter/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── InputBox.jsx
│   │   └── index.js
│   │
│   ├── hooks/
│   │   └── useCurrencyInfo.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <your-repo-url>
```

### 2. Navigate to the Project Directory

```bash
cd currencyconverter
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🌐 API Used

This project uses the **@fawazahmed0/currency-api** to fetch currency exchange rates.

- API: https://github.com/fawazahmed0/exchange-api
- Provides currency exchange rate data.
- Used through a custom React hook to keep API logic separate from the UI components.

## 📚 What I Learned

While building this project, I learned:

- How to create and use custom React hooks to separate API logic from UI components.
- How to build reusable and controlled components using React props.
- How to use `useState`, `useEffect`, and `useId` in a practical project.
- How React state updates work while implementing the currency swap functionality.
- How to fetch and manage API data in a React application.
- How to use Tailwind CSS to create a modern glassmorphism design.
- How to organize a React project using components and custom hooks.

## 👨‍💻 Author

**Abhishek Pandey**

- GitHub: [@pandey-9267](https://github.com/pandey-9267)

---

⭐ If you like this project, consider giving it a star!
