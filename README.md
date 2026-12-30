# FAHIM.DEV

Portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide.

## Run
Needs Node.js 22.12 or newer.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type check and production build into dist/
    npm run preview    # serve the build

## Make it yours
| What | Where |
|---|---|
| Email, LinkedIn, GitHub | `src/data/profile.ts` |
| Project repo links and tech stack | `src/data/projects.ts` |
| Photos, screenshots, certificates | `public/images/` (names in its README.txt) |
| Resume | `public/resume.pdf` |
| Skills, experience, achievements | `src/data/` |

After replacing an image in a deployed site, build and deploy again.

## Contact form
- Set `VITE_FORM_ENDPOINT` in a `.env` file (see `.env.example`) to send messages directly.
- Without it, but with an email in `profile.ts`, the form opens a draft in the visitor's email app.
- With neither, the form says the message was not sent.

## Deploy
Netlify (`public/_redirects`) and Vercel (`vercel.json`) routing is already set up.
