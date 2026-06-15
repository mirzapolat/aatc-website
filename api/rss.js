const FEED_URL = process.env.ACAST_RSS_URL || 'https://feeds.acast.com/public/shows/ace-around-the-cake'

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    res.status(405).send('Method not allowed')
    return
  }

  try {
    const upstream = await fetch(FEED_URL, {
      headers: {
        'User-Agent': 'aatc-website/1.0',
      },
    })

    if (!upstream.ok) {
      throw new Error(`Acast responded with ${upstream.status}`)
    }

    const xml = await upstream.text()

    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=3600')
    res.status(200).send(req.method === 'HEAD' ? '' : xml)
  } catch (error) {
    console.error('Unable to fetch Acast RSS feed:', error)
    res.status(502).send('Unable to fetch podcast feed')
  }
}
