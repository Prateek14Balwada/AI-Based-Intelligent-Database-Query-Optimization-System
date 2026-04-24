# Installation Guide

Follow these steps to set up the **AI-Based Intelligent Database Query Optimization System** on your local machine.

## 📋 Prerequisites

-   **Node.js**: v20.x or higher
-   **npm**: v10.x or higher
-   **PostgreSQL**: (Optional for prototype mode, required for Prisma migrations)

---

## 🛠️ Step 1: Backend Setup

The backend handles database interactions and AI simulation logic.

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables:
    -   Rename `.env.example` (if provided) to `.env` or create a new one.
    -   Add your PostgreSQL connection string:
        ```env
        DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
        ```
4.  Generate Prisma Client:
    ```bash
    npx prisma generate
    ```
5.  Start the backend server:
    ```bash
    npm run dev
    ```
    *The server will start on `http://localhost:5000`.*

---

## 💻 Step 2: Frontend Setup

The frontend provides the premium user interface and dashboard.

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    *The application will be available at `http://localhost:3000`.*

---

## 🧪 Step 3: Verification

1.  Open [http://localhost:3000](http://localhost:3000) in your browser.
2.  Navigate to the **Dashboard**.
3.  Enter a sample SQL query and click **Optimize Query**.
4.  If you see the "AI is Thinking" animation followed by optimized results, the setup is successful.

## ⚠️ Troubleshooting

-   **Prisma Errors**: Ensure your `DATABASE_URL` is correct and PostgreSQL is running. If you are just testing the UI, you can skip migrations.
-   **Port Conflicts**: If port 3000 or 5000 is taken, you can change them in `frontend/package.json` or `backend/src/index.js`.
