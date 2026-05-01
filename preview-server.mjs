// Lightweight static server for preview - NOT used on Vercel
import { readFile } from 'fs/promises'
import { join, extname } from 'path'

const PORT = 3000
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
}

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url)
    let path = url.pathname

    // Serve lez.html at root
    if (path === '/' || path === '') {
      path = '/lez.html'
    }

    const filePath = join(import.meta.dir, 'public', path)
    try {
      const file = await readFile(filePath)
      const ext = extname(filePath)
      const mime = MIME[ext] || 'application/octet-stream'
      return new Response(file, {
        headers: {
          'Content-Type': mime,
          'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
        },
      })
    } catch {
      return new Response('Not Found', { status: 404 })
    }
  },
})

console.log(`🚀 Preview server running at http://localhost:${PORT}`)
