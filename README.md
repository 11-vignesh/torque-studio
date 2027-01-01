# Torque Studio: Design Agency Homepage

Live demo: https://torque-studio-chi.vercel.app/
## Setup
Requires Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000. Production build: `npm run build && npm start`.

## Tech stack
Next.js 16 (App Router), React 19, JavaScript, Tailwind CSS 4, lucide-react.

## Structure
- `app/`: layout (font, SEO metadata, theme script), page, global styles
- `components/`: one component per section, plus reusable cards and heading
- `data/content.js`: services and projects
- `public/projects/`: project thumbnails

## Design idea
A car showroom for a design agency: the car drives in, and visitors can switch on its headlights (`components/ShowroomCar.js`).

## Features
Responsive layout, dark mode (saved per browser), form validation and success message,
hover animations, SEO metadata, `next/image` and `next/font`.

## Assumptions
- The agency and projects are fictional.
- The contact form has no backend, so messages are not sent.
- Thumbnails are simple original SVGs. `next/image` serves SVGs as they are (no resizing),
  but still reserves space and lazy-loads them.

AI assistance was used while building this project.

## Extra features
- Paint picker and headlight switch on the showroom car.
- AI pitch generator (Gemini API, called from `app/api/pitch/route.js`).

To enable the AI, create `.env.local` with `GEMINI_API_KEY=your_key`, then restart.
On Vercel, add the same variable under Settings, Environment Variables.
The endpoint has no rate limiting.
- Find your fit guide (pre-fills the contact form) and a How we work section.
