# Automation Exercise - Playwright E2E Automation Test Framework

This repository contains a robust, industry-standard End-to-End (E2E) automation test framework built for [Automation Exercise](https://automationexercise.com/) using **Playwright**, **TypeScript**, and the **Page Object Model (POM)** design pattern.

## 🚀 Key Features

- **Page Object Model (POM)**: Enforces clean separation of concerns by wrapping page locators and actions in modular classes.
- **Google Ads & Analytics Network Blocking**: Prevents randomized Google Vignette Ads (popups) from disrupting navigation, accelerating execution times by **3x**.
- **Cross-Browser Testing**: Pre-configured to execute across Chromium, Firefox, and Webkit (Safari) engines.
- **Robust Dialog Interception**: Leverages native event hooks to automatically accept browser confirmations (e.g. form submit confirmation dialogs).
- **Sequential Executions & Adaptive Timeouts**: Configured to run tests sequentially to avoid overloading the demo server, complete with custom timeouts for slow API/POST redirections.

---

## 📂 Project Structure

- [playwright.config.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/playwright.config.ts) — Master Playwright configuration file (browsers, workers, timeouts, reports).
- [tsconfig.json](file:///Users/zakaria/Desktop/ecommerce-e2e/tsconfig.json) — Compilation config and TS path aliases.
- [package.json](file:///Users/zakaria/Desktop/ecommerce-e2e/package.json) — Project scripts and dependencies.
- **`pages/`** — Page Objects containing locators and actions:
  - [BasePage.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/pages/BasePage.ts) — Shared navbar headers, footers, and page actions.
  - [HomePage.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/pages/HomePage.ts) — Landing page locators and assertions.
  - [LoginPage.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/pages/LoginPage.ts) — Login, signup, and details form completion.
  - [ProductsPage.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/pages/ProductsPage.ts) — Product lists, searches, category filters, and details page.
  - [CartPage.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/pages/CartPage.ts) — Cart review, quantity updates, order comments, checkout and payment details.
  - [ContactPage.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/pages/ContactPage.ts) — Contact form submission and dialog handlers.
- **`tests/`** — Spec files containing E2E test suites:
  - [register-login.spec.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/tests/register-login.spec.ts) — User registration, login validation, logout, and account deletion.
  - [products-cart.spec.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/tests/products-cart.spec.ts) — Product searches, shopping cart validation, checkout, and payment confirmation.
  - [contact-us.spec.ts](file:///Users/zakaria/Desktop/ecommerce-e2e/tests/contact-us.spec.ts) — Contact form submission.

---

## 🛠️ Getting Started

### Prerequisites

Make sure you have Node.js installed (v18 or higher is recommended).

### Installation

1. Install project dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browser binaries:
   ```bash
   npx playwright install
   ```

---

## 🧪 Running Tests

You can run the test suite using the standard Playwright CLI commands:

- **Run all tests (headless)**:
  ```bash
  npx playwright test
  ```

- **Run all tests (headed)**:
  ```bash
  npx playwright test --headed
  ```

- **Run on a specific browser (e.g., Chromium)**:
  ```bash
  npx playwright test --project=chromium
  ```

- **Run a specific spec file**:
  ```bash
  npx playwright test tests/register-login.spec.ts
  ```

- **Open Playwright UI Mode**:
  ```bash
  npx playwright test --ui
  ```

- **View Test Execution Report**:
  ```bash
  npx playwright show-report
  ```
