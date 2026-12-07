# Triangle Techno Ventures Ltd. (TTVL) — Corporate B2B Website

B2B corporate website for **Triangle Techno Ventures Ltd.** focused on **Fire Fighting Equipment (10 categories)** and **Technical Engineering Services (7 categories)**, built with a stateless Next.js + Tailwind CSS frontend and an Express.js + Nodemailer backend (no database).

## Project Structure

- `frontend/` — Next.js 15 (App Router, TypeScript, Tailwind CSS)
  - `src/data/` — Static bilingual (`EN | বাংলা`) data for products, services, projects, and site info
  - `src/context/AppContext.tsx` — Language switcher & Quote Basket (RFQ) state persisted in `localStorage`
  - `src/utils/datasheet.ts` — On-demand branded PDF datasheet generator (`jspdf`) for every product
  - `src/app/` — 6 pages: Home (`/`), Products (`/products`), Services (`/services`), About Us (`/about`), Projects (`/projects`), Contact Us (`/contact`)
- `backend/` — Node.js + Express.js stateless mailer API
  - `src/server.js` — `/api/health`, `/api/rfq`, `/api/site-survey`, `/api/contact`
  - `src/mailer.js` — Nodemailer SMTP transport (falls back to console preview mode when SMTP env vars are not set)

## Quick Start

### 1. Backend API (Port 5000)
```bash
cd backend
cp .env.example .env
# Edit .env with your SMTP credentials (Gmail App Password, Zoho, or cPanel SMTP)
npm run dev
```

### 2. Frontend (Port 3000)
```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
