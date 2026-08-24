# 🇮🇳 Smart India Hackathon (SIH) 2026 - Problem Statement Browser

An interactive, responsive portal browser application built to search, filter, explore, and export problem statements for the **Smart India Hackathon 2026**. Designed with a premium, clean **Pastel Tricolor** theme reflecting the SIH visual identity.

---

## ✨ Key Features

*   **🔍 Full-Text Live Search**: Instantly query statements by ID, PS Number, Title, Description, Theme, Organization, or Department.
*   **📊 Live Dashboard Metrics**: View dynamic summary counts for total statements, Software vs. Hardware category percentages, total unique themes, and participating ministries/organizations.
*   **🧪 Multi-Dimensional Sidebar Filters**: Narrow down statements by Category, Theme, and Organization. Quick-reset buttons allow clearing active filters easily.
*   **📱 Fully Responsive Layout**: Seamless styling transitions optimized for:
    *   **Mobile (<600px)**: Compact single-column layouts with vertical metric stacking.
    *   **Tablet (<992px)**: Stacked sidebar filters and flow layout.
    *   **Laptop & Desktop (>992px)**: Dual-column grid with sticky sidebar filters.
*   **📄 Responsive Detail Modal**: View problem descriptions, department details, submission limits, deadlines, and external links in an overlay dialog. Automatically scales to a bottom-sheet on mobile devices.
*   **📥 Dataset Exports**: Relocated next to the live results counter for quick access. Export the filtered subset of statements to **CSV** or **JSON** formats instantly.

---

## 🛠️ Technology Stack

*   **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Styling**: Vanilla CSS (PostCSS) with modern HSL pastel variables, glassmorphic effects, and fluid media queries.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Setup and Running
1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Start local development server**:
    ```bash
    npm run dev
    ```
    Access the app at: `http://localhost:5173/`

3.  **Create production build**:
    ```bash
    npm run build
    ```

---

## 🌿 Repository Branching Structure

*   **`main`**: Restored to the original clean raw state, containing only original documentation files and raw CSV/JSON data folders.
*   **`interractive-SIH`**: Contains this fully-interactive Vite React web app.

To switch branches:
```bash
# To access original files
git checkout main

# To access this interactive browser application
git checkout interractive-SIH
```

---

## 👨‍💻 Author & Attribution

*   **Author**: Anurag Shre
*   **LinkedIn**: [@anuragshre](https://www.linkedin.com/in/anuragshre/)
*   **GitHub Repository**: [SIH-2026-Browser](https://github.com/Sovereign-Immortal/SIH-2026-Browser)
*   **Data Source**: Official [Smart India Hackathon Portal](https://sih.gov.in/sih2026PS)
