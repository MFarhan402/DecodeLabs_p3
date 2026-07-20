# DecodeLabs_p3 — CI/CD Pipeline Basics

[![CI/CD Pipeline](https://github.com/MFarhan402/DecodeLabs_p3/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/MFarhan402/DecodeLabs_p3/actions/workflows/ci-cd.yml)

> **DecodeLabs Industrial Training Kit | Batch 2026 | Project 3**

## 🎯 Project Goal

Understand and implement **Continuous Integration / Continuous Deployment (CI/CD)** using GitHub Actions. This project automates the build, test, and deployment stages every time code is pushed to the `main` branch.

---

## 🏗️ Pipeline Architecture

```
Push to main
     │
     ▼
┌─────────────────────────────────────────────────┐
│  Stage 1 & 2: Install & Test                    │
│  ✅ Set up Node.js (v18 & v20)                  │
│  ✅ Install dependencies (npm install)           │
│  ✅ Run all unit tests (npm test)                │
└────────────────────┬────────────────────────────┘
                     │ (passes)
                     ▼
┌─────────────────────────────────────────────────┐
│  Stage 3: Build                                 │
│  ✅ Validate application starts correctly        │
│  ✅ Confirm build artifact is healthy            │
└────────────────────┬────────────────────────────┘
                     │ (passes)
                     ▼
┌─────────────────────────────────────────────────┐
│  Stage 4: Deploy (Simulated)                    │
│  🚀 Print deployment confirmation               │
│  📢 Post-deploy notification                    │
└─────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
DecodeLabs_p3/
├── .github/
│   └── workflows/
│       └── ci-cd.yml      # GitHub Actions pipeline definition
├── src/
│   └── index.js           # Main application module
├── tests/
│   └── app.test.js        # Unit tests (Node.js built-in test runner)
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- [Git](https://git-scm.com/)

### Installation

```bash
git clone https://github.com/MFarhan402/DecodeLabs_p3.git
cd DecodeLabs_p3
npm install
```

### Run the Application

```bash
npm start
```

### Run Tests Locally

```bash
npm test
```

### Run Build Step

```bash
npm run build
```

---

## ⚙️ How the CI/CD Pipeline Works

The pipeline is defined in [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) and is triggered automatically on every `push` or `pull_request` to the `main` branch.

| Stage | Job Name | Description | Depends On |
|-------|----------|-------------|------------|
| 1 & 2 | `test` | Install dependencies & run unit tests on Node v18 and v20 | — |
| 3 | `build` | Validate the app loads without errors | `test` ✅ |
| 4 | `deploy` | Simulate a production deployment | `build` ✅ |

> 💡 If any stage **fails**, all subsequent stages are **blocked**. This ensures broken code never reaches deployment.

---

## 🧪 Tests

Tests are written using **Node.js built-in test runner** (no extra packages needed).

| Test | Status |
|------|--------|
| `add(2, 3)` equals `5` | ✅ |
| Negative number addition | ✅ |
| `subtract(10, 4)` equals `6` | ✅ |
| Subtraction can produce negative result | ✅ |
| Greet message includes name | ✅ |
| Greet message includes DecodeLabs branding | ✅ |

---

## 📚 Key Concepts Learned

- **Continuous Integration (CI)**: Automatically test every code change to catch bugs early.
- **Continuous Deployment (CD)**: Automatically deploy code that has passed all tests.
- **Pipeline Stages**: Ordered jobs that depend on each other (test → build → deploy).
- **Matrix Strategy**: Run tests on multiple Node.js versions simultaneously.
- **GitHub Actions**: A free CI/CD platform built directly into GitHub.

---

## 👨‍💻 Author

**Muhammad Farhan** | Intern | Batch 2026
