# Worklog

---
Task ID: 1
Agent: Main Agent
Task: Fix site launch and prepare for Vercel deployment

Work Log:
- Diagnosed site not launching: Next.js dev server crashes repeatedly in sandbox environment
- Identified root cause: page.tsx was injecting full lez.html (with `<html>`, `<head>`, `<body>` tags) via dangerouslySetInnerHTML into layout.tsx which already has those tags → nested HTML causing rendering failure
- Fixed page.tsx: Now extracts only `<style>` CSS and `<body>` innerHTML from lez.html, injects them properly via React JSX
- Updated layout.tsx: Minimal wrapper with `<html lang="fr">`, proper favicon link, black background
- Updated next.config.ts: Removed `output: "standalone"` (not needed for Vercel), kept `ignoreBuildErrors` and `allowedDevOrigins`
- Created preview-server.mjs: Lightweight Bun-based static file server for sandbox preview (Next.js dev server unstable in sandbox)
- Verified build: `npx next build` succeeds, generates 102KB static HTML at `.next/server/app/index.html`
- Verified all images: 30 images confirmed present and serving (200 status) via preview server
- Server runs on port 3000, Caddy proxies from port 81

Stage Summary:
- Site fully functional and ready for Vercel deployment
- page.tsx properly reads and injects lez.html content without HTML nesting
- Build compiles successfully with static pre-rendering
- All 30 images (logos, menu, gallery, hero) present in public/images/
- For preview: use `bun preview-server.mjs` (Next.js dev server crashes in sandbox)
- Deploy to Vercel: just push to git and connect repo - standard Next.js deployment
