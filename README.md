# RealSuccess Admin Dashboard

Admin dashboard built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS** for managing events, sessions, announcements, tickets (including QR code generation/scanning), and team communications powered by [`realsuccess-backend`](https://github.com/asyncrafi/realsuccess-backend).

## Tech Stack

- Next.js, React, TypeScript
- QR code generation & scanning (`qrcode`, `html5-qrcode`)
- Forms & validation (`@hookform/resolvers`, `input-otp`)
- UI & motion (`lucide-react`, `gsap`, `class-variance-authority`, `clsx`)
- Docker support (`Dockerfile`)

## Project Structure

```text
realsuccess-admin-dashbaord/
├── app/               # Next.js App Router pages
├── src/               # Components, hooks, API client, utilities
├── public/            # Static assets
├── Dockerfile
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Data Flow

```mermaid
flowchart LR
    Admin[Event Staff] --> UI[Next.js Admin Dashboard]
    UI --> QR[QR Ticket Scanner]
    UI --> API[RealSuccess Django API]
    API --> DB[(PostgreSQL)]
```

## Running Locally

```bash
npm install
npm run dev
```

Or with Docker:

```bash
docker build -t realsuccess-admin .
docker run -p 3000:3000 realsuccess-admin
```

---

Built by **Md Shamsuzzaman (Rafi)** | [asyncrafi.github.io](https://asyncrafi.github.io/) | [LinkedIn](https://www.linkedin.com/in/asyncrafi)
