# MentorLoop Frontend

Web app for MentorLoop, a platform where instructors sell seats in live online courses and students enroll, pay and leave reviews.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)

- Live app: <https://mentor-loop.nahid-mahmud.xyz>
- Backend repository: <https://github.com/Nahid-Mahmud/mentor-loop-backend>

## Table of Contents

- [Demo Accounts](#demo-accounts)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Architecture](#architecture)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Demo Accounts

Use these accounts to try the [live app](https://mentor-loop.nahid-mahmud.xyz/login). The password for all three is `Demo-311ea7b7`.

| Role       | Email                    |
| :--------- | :----------------------- |
| Student    | `student@example.com`    |
| Instructor | `instructor@example.com` |
| Admin      | `admin@example.com`      |

Payments run in Stripe test mode, so no real money is charged. Pay with the card `4242 4242 4242 4242`, any future expiry date and any CVC.

## Features

| Role       | What they can do                                                                                                                        |
| :--------- | :-------------------------------------------------------------------------------------------------------------------------------------- |
| Guest      | Browse, search, filter and sort courses; read reviews and instructor profiles                                                           |
| Student    | Enroll and pay through Stripe Checkout, open meeting links after payment, cancel unpaid enrollments, see transactions, review courses   |
| Instructor | Create, edit and delete own courses, set meeting links, see students and reviews, mark enrollments as completed, view statistics        |
| Admin      | Manage categories, change user roles, block users, view all payments and platform statistics                                            |

Every logged-in user can also edit their profile and photo. Login works with email and password or with Google, and forgotten passwords can be reset by email.

## Tech Stack

| Area           | Tools                                                                        |
| :------------- | :--------------------------------------------------------------------------- |
| Framework      | Next.js 16 (App Router, Cache Components, Partial Prefetching), React 19     |
| Language       | TypeScript                                                                   |
| Styling        | Tailwind CSS 4, shadcn/ui on Base UI, Lucide icons                           |
| Data           | Redux Toolkit (RTK Query) with Axios in the browser, `fetch` on the server   |
| Forms          | React Hook Form, Zod                                                         |
| Rich text      | Jodit editor, `sanitize-html`                                                |
| Charts         | Recharts                                                                     |
| Bot protection | Google reCAPTCHA v2                                                          |

## Getting Started

### Prerequisites

- Node.js 20.9 or later (the backend needs 22.22.1 or later)
- pnpm
- The [MentorLoop backend](https://github.com/Nahid-Mahmud/mentor-loop-backend#getting-started), running at `http://localhost:5000` with sample data

### Installation

1. Clone the repository and install the packages.

   ```bash
   git clone https://github.com/Nahid-Mahmud/mentor-loop-frontend.git
   cd mentor-loop-frontend
   pnpm install
   ```

2. Create the environment file. The default values work with a local backend.

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server.

   ```bash
   pnpm dev
   ```

Open <http://localhost:3000>. The backend's `FRONTEND_URL` must be this same address, or the browser blocks the requests.

## Environment Variables

[`.env.example`](.env.example) lists every variable with a comment.

| Variable                         | Required | Purpose                                                                                                          |
| :------------------------------- | :------- | :--------------------------------------------------------------------------------------------------------------- |
| `BACKEND_URL`                    | Yes      | Backend address for the Next.js server, including `/api/v1`                                                      |
| `NEXT_PUBLIC_BACKEND_URL`        | Yes      | Backend address for the browser. Use `/api/v1` in production                                                     |
| `NEXT_PUBLIC_DEMO_PASSWORD`      | No       | Shows the demo accounts on the login page. Must match `DEMO_PASSWORD` in the backend                             |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | No       | Shows the captcha on the login, register and forgot password forms. Set it together with the backend's secret key |

> [!WARNING]
> Everyone can read variables that start with `NEXT_PUBLIC_`, so never put a secret in them. `NEXT_PUBLIC_DEMO_PASSWORD` also gives visitors an admin login. Leave it empty on a site with real users.

Next.js puts these values into the build. Build again after you change one.

## Scripts

| Command             | Description                           |
| :------------------ | :------------------------------------ |
| `pnpm dev`          | Start the development server          |
| `pnpm build`        | Create a production build             |
| `pnpm start`        | Serve the production build            |
| `pnpm lint`         | Run ESLint                            |
| `pnpm tsc --noEmit` | Check the types without a build       |

There are no automated tests in this repository. The [backend](https://github.com/Nahid-Mahmud/mentor-loop-backend#testing) has its own test suite.

## Architecture

```text
.
├── public/              # Static files
└── src/
    ├── app/
    │   ├── (public)/    # Home, courses, instructors, about, login, checkout, payment result
    │   └── dashboard/   # Student, instructor and admin dashboards, and the shared profile page
    ├── components/
    │   ├── ui/          # shadcn/ui components
    │   └── ...          # Components by area: auth, courses, dashboard, home, layout, shared
    ├── config/          # Site name, menus, captcha and course options
    ├── hooks/           # Shared React hooks
    ├── lib/             # Server API client, sessions, formatting, Zod schemas
    ├── redux/           # Store, Axios client and one RTK Query API per feature
    ├── types/           # Shared types
    └── proxy.ts         # Renews sessions and sends guests to the login page
```

### Data Flow

```text
Server Components -> lib/api (fetch) --------------------> BACKEND_URL
Client Components -> RTK Query -> Axios -> /api/v1 (rewrite) -> BACKEND_URL
```

- **Public data:** the server caches categories, courses and instructors for a short time. A change in a dashboard clears the matching cache at once. Course search is never cached.
- **Rewrite:** in production, the browser calls `/api/v1` on this site and Next.js forwards the request. The login cookies then belong to this site, so Server Components can read them.

### Authentication

- The backend stores the access and refresh tokens in `httpOnly` cookies, so JavaScript in the browser cannot read them.
- `src/proxy.ts` renews an expired access token and redirects guests away from `/dashboard`, `/checkout` and `/payment`.
- The proxy only checks that a cookie exists. Private pages check the user with `requireUser` or `requireRole` from `src/lib/auth/session.ts`, and the backend checks every private request again.

### Further Reading

- [PRODUCT.md](PRODUCT.md): users, scope and wording rules
- [DESIGN.md](DESIGN.md): colors, type, spacing and component rules

## Deployment

The app runs on any host that supports Next.js, such as Vercel.

1. Deploy the [backend](https://github.com/Nahid-Mahmud/mentor-loop-backend#deployment) first, with `FRONTEND_URL` set to the address of this site.
2. Set `BACKEND_URL` to the full backend address, including `/api/v1`.
3. Set `NEXT_PUBLIC_BACKEND_URL` to `/api/v1`.
4. For Google login, set the backend's `GOOGLE_CALLBACK_URL` to `https://<your-site>/api/v1/auth/google/callback`, and add the same address as a redirect URI in the Google Cloud console.
5. For the captcha, add your domain to the reCAPTCHA key.
6. Run `pnpm build`, then `pnpm start`. Vercel does this for you.

## Contributing

1. Create a branch from `main`.
2. Make the change. Follow [DESIGN.md](DESIGN.md) for anything visual.
3. Run `pnpm lint` and `pnpm build`.
4. Commit in the [Conventional Commits](https://www.conventionalcommits.org) style used in this repository, such as `feat: add course filters`.
5. Open a pull request.

## License

No license has been granted. All rights reserved by the author.
