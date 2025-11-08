const GROWW_URL = process.env.GROWW_PROXY_URL || 'https://groww.in/v1/api/primaries/v1/ipo/open';
const CACHE_TTL = parseInt(process.env.CACHE_TTL_SECONDS || '30', 10);

let cached = null;
let cachedAt = 0;

export async function GET() {
  try {
    const now = Date.now();

    if (cached && now - cachedAt < CACHE_TTL * 1000) {
      return Response.json({ cached: true, data: cached, fetchedAt: cachedAt });
    }

    const upstream = await fetch(GROWW_URL, {
      headers: { Accept: 'application/json', 'User-Agent': 'live-ipo-app' },
      cache: 'no-store'
    });

    if (!upstream.ok) {
      return Response.json(
        { error: "Failed fetching from Groww", status: upstream.status },
        { status: 502 }
      );
    }

    const json = await upstream.json();
    const list = Array.isArray(json.ipoList) ? json.ipoList : [];

    cached = { list };
    cachedAt = Date.now();

    return Response.json({ cached: false, data: cached, fetchedAt: cachedAt });
  } catch (err) {
    return Response.json(
      { error: "Proxy error", message: err.message },
      { status: 500 }
    );
  }
}
