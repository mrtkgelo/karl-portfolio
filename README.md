# Karl's Portfolio

A personal developer portfolio showcasing my projects, technical skills, experience, and creative work.

## Overview

This portfolio presents my journey as a Computer Science student and aspiring software developer through an interactive professional portfolio and a personal creative space.

## Features

- Professional developer portfolio
- Interactive creative dashboard
- Responsive design
- Smooth transitions and animations
- Project showcase
- Technical skills and experience
- Personal creative gallery

## Tech Stack

- Next.js
- TypeScript
- React
- Tailwind CSS
- Motion
- Lucide Icons

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/mrtkgelo/karl-portfolio.git
cd karl-portfolio
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

Deployment is planned using Vercel.

## Portfolio Studio

The public portfolio reads its projects, experience, education, tech stack,
certification folders, and contact links from one Supabase content record. If
Supabase is not configured, the site continues to use its bundled starter
content. The private editor lives at `/studio`; only explicitly approved
Supabase accounts can sign in and save changes.

### Configure the editor

1. Create a Supabase project and copy its project URL and anon/public key from
   **Project Settings → API**.
2. Copy `.env.example` to `.env.local` and fill in those two values. Never use
   the Supabase `service_role` key in this app or expose it to the browser.
3. Run [`supabase/setup.sql`](./supabase/setup.sql) in the Supabase SQL Editor.
   It creates the public read-only content table, admin allowlist, and public
   certificate-image bucket with upload rules.
4. In Supabase **Authentication → Users**, create your editor account. Copy its
   user UUID, then add it to the allowlist from the SQL Editor:

   ```sql
   insert into public.portfolio_admins (user_id)
   values ('YOUR_AUTH_USER_UUID')
   on conflict (user_id) do nothing;
   ```

5. Disable public sign-ups in Supabase Authentication settings, then start the
   site and visit `/studio`. The first successful save initializes your content
   record from the existing starter portfolio.
6. Add the same environment variables to your hosting provider before
   deployment. Public content changes are stored in Supabase and are visible
   immediately after saving.

The certificate editor accepts a public image URL or uploads scans to
Supabase Storage (maximum 10 MB per image). Uploaded scans are public so they
can be displayed on the portfolio; editor writes remain restricted by row-level
security policies.

## License

This project is currently intended as a personal portfolio. Licensing details may be added later.