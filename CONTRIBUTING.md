# Contributing to RendaFacil

Thank you for your interest in contributing to **RendaFacil**! We are committed to building the best rental contract platform in Portugal, and your help is valuable.

## 🚀 Getting Started

1.  **Fork the repository** to your own GitHub account.
2.  **Clone the project** to your local machine:
    ```bash
    git clone https://github.com/your-username/rendafacil.git
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Set up Environment**:
    Copy `.env.example` to `.env.local` and configure your Supabase credentials.

## 🛠 Development Workflow

1.  **Create a Branch**:
    Always work on a feature branch, not `main`.
    ```bash
    git checkout -b feat/my-new-feature
    ```
    Use prefixes like `feat:`, `fix:`, `docs:`, `style:`, `refactor:`.

2.  **Make Changes**:
    - Write clean, type-safe TypeScript code.
    - Avoid `any` types.
    - Use strict mode.
    - Follow the design system in `src/app/globals.css`.

3.  **Verify**:
    Before committing, ensure everything passes:
    ```bash
    npm run lint
    npm run build
    ```

4.  **Commit**:
    Write clear, descriptive commit messages.

## 📐 Coding Standards

- **Language**: TypeScript (Strict)
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS (Utility-first)
- **Formatting**: Prettier (default config)
- **Localization**: Use `t('key')` from `useApp` context. Do not hardcode text.

## 📦 Pull Requests

1.  Push your branch to GitHub.
2.  Open a Pull Request against the `main` branch.
3.  Describe your changes and link any related issues.
4.  Wait for code review!

## 🤝 Community

If you have questions, please open an Issue.

---
**Thank you for contributing!** 🚀
