# Currency Converter

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-not%20specified-lightgrey)](#license)

A responsive, browser-based currency converter built with React and Tailwind CSS. It retrieves live exchange rates from a public CDN-backed currency API and calculates conversions for a wide range of currencies and cryptocurrencies.

Repository: [pandey-9267/currencyConverter](https://github.com/pandey-9267/currencyConverter)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [Screenshots and Demo](#screenshots-and-demo)
- [External Currency API](#external-currency-api)
- [Database](#database)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## Overview

Currency Converter helps users estimate conversions between currencies by selecting a source currency and a target currency, entering an amount, and submitting the conversion form.

The application is entirely client-side. It does not maintain accounts or a database. Exchange-rate data is fetched when the source currency changes, and the converted amount is calculated locally using the target currency's rate from the fetched response.

Primary users include:

- Travelers checking approximate exchange values
- Learners practicing React state and custom hooks
- Developers exploring currency API integration

## Features

- Numeric amount input
- Source and target currency dropdowns
- Dynamic target currency options from the fetched exchange-rate data
- Live conversion triggered by form submission
- Currency swap control
- Default conversion pair: USD to INR
- Full-screen responsive layout
- Fetching and state encapsulated in a reusable custom React hook
- ESLint configuration for JavaScript and React

## Tech Stack

| Category | Technology |
| --- | --- |
| Frontend | React 19, Tailwind CSS 4 |
| Build tool | Vite 8 |
| Programming language | JavaScript (ES modules), JSX, CSS |
| Styling | Tailwind CSS, custom global CSS |
| React tooling | React DOM, React Hooks |
| External data | Fawaz Ahmed Currency API hosted through jsDelivr |
| Development tools | ESLint 10, npm |
| Package formats | npm, `package-lock.json` |

## Project Architecture

The app uses a small React component architecture. `App` owns the conversion state and coordinates the UI, while `useCurrencyInfo` fetches exchange-rate data for the selected source currency. `InputBox` provides reusable amount and currency controls.

```mermaid
flowchart LR
    User[User] --> App[App component]
    App --> InputBox[Reusable InputBox component]
    App --> Hook[useCurrencyInfo hook]
    Hook --> API[jsDelivr Currency API]
    API --> Hook
    Hook --> App
    App --> Result[Converted amount]
```

### Data flow

1. `useCurrencyInfo("usd")` initially requests USD exchange-rate data.
2. The hook stores the returned `usd` object in state.
3. `App` derives currency dropdown options with `Object.keys(CurrencyInfo)`.
4. When the user changes the source currency, the hook fetches a new rate object for that currency.
5. Submitting the form multiplies the entered amount by `CurrencyInfo[to]`.
6. The swap control exchanges the source and target currencies and swaps the displayed amounts.

## Project Structure

```text
currencyConverter/
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── InputBox.jsx
    │   └── index.js
    └── hooks/
        └── useCurrencyInfo.js
```

### Important files

| File | Purpose |
| --- | --- |
| [`src/main.jsx`](src/main.jsx) | Mounts the React application in Strict Mode |
| [`src/App.jsx`](src/App.jsx) | Owns conversion state and renders the main form |
| [`src/hooks/useCurrencyInfo.js`](src/hooks/useCurrencyInfo.js) | Fetches exchange rates for a source currency |
| [`src/components/InputBox.jsx`](src/components/InputBox.jsx) | Reusable amount and currency selector |
| [`src/components/index.js`](src/components/index.js) | Exports the reusable component |
| [`src/index.css`](src/index.css) | Loads Tailwind CSS |
| [`vite.config.js`](vite.config.js) | Configures the React and Tailwind Vite plugins |
| [`eslint.config.js`](eslint.config.js) | Configures ESLint for JavaScript and JSX |

## Installation and Setup

### Prerequisites

- Node.js `20.19+` or `22.12+` (required by Vite 8)
- npm, included with Node.js
- An internet connection for the exchange-rate API

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/pandey-9267/currencyConverter.git

# 2. Enter the project directory
cd currencyConverter

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Vite prints the local URL in the terminal, normally `http://localhost:5173`.

To install exactly from the existing lockfile:

```bash
npm ci
```

## Environment Variables

No environment variables are read or required by the current application. The source currency and API request are fixed in source code, and no API key or secret is required.

There is currently no `.env` or `.env.example` file.

## Usage

1. Open the application in a browser.
2. Enter an amount in the **From** field.
3. Select the source currency.
4. Select the destination currency.
5. Choose **Convert**.
6. Read the result in the disabled **To** amount field.
7. Choose **swap** to reverse the currencies and exchange the displayed amounts.

Example workflow:

- Source: `USD`
- Target: `INR`
- Amount: `100`
- Conversion: `100 × current USD-to-INR exchange rate`

The result depends on the latest data returned by the external API.

## Screenshots and Demo

No screenshot or demo asset is currently stored in the repository.

No deployed application URL or demo video URL has been verified.

> **Placeholder:** Add a screenshot or GIF to `docs/` and link it here after the UI is captured.

## External Currency API

The app calls the Fawaz Ahmed Currency API through jsDelivr:

```text
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currency}.json
```

### Request example

```text
GET https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json
```

### Response shape

```json
{
  "date": "2026-12-19",
  "usd": {
    "eur": 0.93743737,
    "inr": 92.43495976,
    "gbp": 0.78304347
  }
}
```

The `usd` property name changes to match the requested currency. The app obtains `res[currency]`, reads all supported target currency codes as keys, and calculates:

```text
converted amount = entered amount × res[currency][targetCurrency]
```

No authentication or API key is implemented. Availability and accuracy of conversion values depend on the third-party provider.

## Database

This project does not use a database. All application state is stored in React component state in the browser:

- Entered source amount
- Source currency
- Target currency
- Calculated converted amount
- Fetched currency-rate object

No persisted user data or server-side storage is implemented.

## Testing

No test runner or test files are currently configured. The npm scripts contain no test command.

Available quality and build commands:

```bash
npm run lint
npm run build
npm run preview
```

- `npm run lint` checks the project with ESLint.
- `npm run build` creates a production bundle in `dist/`.
- `npm run preview` serves the production bundle locally for verification.

## Deployment

No deployment platform or deployment configuration is currently checked into the repository.

Because this is a Vite single-page app, the verified production build process is:

```bash
npm run build
```

Deploy the generated `dist/` directory to a static hosting platform such as Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

For SPAs with no configured routes, a standard static deployment of `dist/` is sufficient. If routing is introduced in the future, configure the host to serve `index.html` for application routes.

## Troubleshooting

### Vite requires a newer Node.js version

Vite 8 requires Node.js `20.19+` or `22.12+`. Check your version:

```bash
node --version
```

Upgrade Node.js, then reinstall dependencies if necessary.

### Currency data does not load

- Confirm that internet access is available.
- Open the jsDelivr API URL for the selected currency directly in a browser.
- Check the browser developer console for a failed network request or CORS error.
- Retry if the third-party CDN or API is temporarily unavailable.

### The converted amount is blank or incorrect

- Ensure the source amount is entered.
- Select a source and target currency.
- Submit the form using **Convert**.
- Verify that the external API response contains a rate for the selected target currency.

### Port 5173 is already in use

Start Vite on another port:

```bash
npm run dev -- --port 5174
```

## Future Improvements

The following are proposed improvements, not implemented features:

- Loading, error, and offline states for API failures
- Exchange-rate timestamp and source attribution
- Input validation for negative and empty amounts
- Automatic conversion without requiring submission
- Local caching and periodic refresh of exchange rates
- Unit and integration tests
- Currency names instead of currency codes
- Precision controls and formatted output
- User-selected theme
- Deployment configuration and a verified production URL
- Screenshots or a short demo

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make and test your changes.
4. Run lint and build checks:

   ```bash
   npm run lint
   npm run build
   ```

5. Commit your changes:

   ```bash
   git commit -m "Add your feature"
   ```

6. Push the branch and open a pull request.

## License

No license file is present and no license has been specified in the repository. All rights are not explicitly granted by a repository license. Use or distribution outside the repository owner's permission may be restricted.

## Author

Created and maintained by [pandey-9267](https://github.com/pandey-9267).

Additional author, contact, and social links were not provided in the project.
