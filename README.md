# Rowan Ellery — Speaker site (Concept by SaifurHub)

Next.js 15 (App Router) · Vercel · Supabase (optional)

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```
The booking and newsletter forms work without a backend (they just return success).

## Turn on Supabase (store inquiries + subscribers)
1. Create a Supabase project.
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Copy `.env.example` to `.env.local` and fill `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
4. On Vercel: Project → Settings → Environment Variables → add the same two.

The service role key is only used in `app/api/*` (server side). Never expose it in client code.

## Deploy on Vercel
```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```
Or push to GitHub and import the repo in Vercel.

## Where to edit
- Content: `app/page.js` (TALKS, WHY, TESTIMONIALS arrays at the top)
- Styles: `app/globals.css` (colors in `:root`)
- Photos: `public/img/`
- Media kit files: put them in `public/media/` and set `href` in `components/MediaKit.js`
- Speaker reel: replace the `.reel` block in `app/page.js` with a `<video>` tag
- Client logos: the "Trusted by" row uses demo wordmarks; swap for real logos
