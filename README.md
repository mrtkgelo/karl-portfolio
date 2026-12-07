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

## Updating portfolio content

Professional portfolio content is kept in `data/portfolio.ts`. Replace the
bracketed placeholders with verified personal details. Project entries support
featured placement, a URL slug, summary, technologies, optional role and
timeline, case-study sections, repository/live links, and thumbnail/gallery
images. Leave optional fields empty until you have real content. Add image files
to `public/` and use their root-relative paths (for example
`/projects/preview.webp`) in project image fields. A non-null project slug
enables its `/projects/[slug]` case-study route.

Skills, education, experience, certifications, exploration topics, and contact
links can also be added to their typed collections in that file.

## Deployment

Deployment is planned using Vercel.

## License

This project is currently intended as a personal portfolio. Licensing details may be added later.