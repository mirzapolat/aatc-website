import { createReadStream, existsSync } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const FEED_URL = process.env.ACAST_RSS_URL || 'https://feeds.acast.com/public/shows/ace-around-the-cake'
const PORT = Number.parseInt(process.env.PORT || '4173', 10)
const CACHE_TTL_MS = 10 * 60 * 1000

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, 'dist')

let cachedFeed = null
let cachedAt = 0

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

async function fetchFeed() {
  if (cachedFeed && Date.now() - cachedAt < CACHE_TTL_MS) return cachedFeed

  const upstream = await fetch(FEED_URL, {
    headers: {
      'User-Agent': 'aatc-website/1.0',
    },
  })

  if (!upstream.ok) {
    throw new Error(`Acast responded with ${upstream.status}`)
  }

  cachedFeed = await upstream.text()
  cachedAt = Date.now()
  return cachedFeed
}

function sendText(res, statusCode, body, contentType = 'text/plain; charset=utf-8') {
  res.writeHead(statusCode, { 'Content-Type': contentType })
  res.end(body)
}

async function serveFeed(req, res) {
  try {
    const xml = await fetchFeed()
    res.writeHead(200, {
      'Cache-Control': 'public, max-age=600, stale-while-revalidate=3600',
      'Content-Type': 'application/rss+xml; charset=utf-8',
    })
    res.end(req.method === 'HEAD' ? '' : xml)
  } catch (error) {
    console.error('Unable to fetch Acast RSS feed:', error)
    if (cachedFeed) {
      res.writeHead(200, {
        'Cache-Control': 'public, max-age=60',
        'Content-Type': 'application/rss+xml; charset=utf-8',
      })
      res.end(req.method === 'HEAD' ? '' : cachedFeed)
      return
    }

    sendText(res, 502, 'Unable to fetch podcast feed')
  }
}

async function serveStatic(req, res) {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const decodedPath = decodeURIComponent(url.pathname)
  const requestedPath = decodedPath === '/' ? '/index.html' : decodedPath
  const filePath = path.normalize(path.join(distDir, requestedPath))
  const safePath = filePath.startsWith(distDir) ? filePath : path.join(distDir, 'index.html')

  let targetPath = safePath

  try {
    const fileStat = await stat(targetPath)
    if (fileStat.isDirectory()) targetPath = path.join(targetPath, 'index.html')
  } catch {
    targetPath = path.join(distDir, 'index.html')
  }

  if (!existsSync(targetPath)) {
    sendText(res, 404, 'Build output not found. Run npm run build first.')
    return
  }

  const ext = path.extname(targetPath)
  res.writeHead(200, {
    'Cache-Control': targetPath.endsWith('index.html') ? 'no-cache' : 'public, max-age=31536000, immutable',
    'Content-Type': contentTypes[ext] || 'application/octet-stream',
  })

  if (req.method === 'HEAD') {
    res.end()
    return
  }

  createReadStream(targetPath).pipe(res)
}

createServer(async (req, res) => {
  if (!req.url) {
    sendText(res, 400, 'Bad request')
    return
  }

  if (req.url.startsWith('/api/rss')) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' })
      res.end('Method not allowed')
      return
    }

    await serveFeed(req, res)
    return
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' })
    res.end('Method not allowed')
    return
  }

  await serveStatic(req, res)
}).listen(PORT, () => {
  console.log(`ACE AROund the Cake website listening on http://localhost:${PORT}`)
})
