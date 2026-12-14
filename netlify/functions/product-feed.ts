import type { Handler } from '@netlify/functions';
import { buildProductFeed, type FeedProductRow } from '../../src/lib/productFeed';

/**
 * Product XML feed, served at /products.xml (see public/_redirects).
 * The XML itself is built in src/lib/productFeed.ts, shared with the
 * admin "Download Product XML" button.
 */

function siteUrl() {
  return (process.env.SITE_URL || process.env.URL || 'http://localhost:8888').replace(/\/+$/, '');
}

async function fetchAllProducts(): Promise<FeedProductRow[]> {
  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  if (!url || !key) throw new Error('Supabase is not configured for functions (SUPABASE_URL / key missing).');

  const rows: FeedProductRow[] = [];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const res = await fetch(`${url}/rest/v1/products?select=*&order=name.asc`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Range: `${from}-${from + pageSize - 1}`,
      },
    });
    if (!res.ok) throw new Error(`Supabase products lookup failed (${res.status}): ${await res.text()}`);
    const page = (await res.json()) as FeedProductRow[];
    rows.push(...page);
    if (page.length < pageSize) break;
  }
  return rows;
}

export const handler: Handler = async () => {
  try {
    const rows = await fetchAllProducts();
    const { body, count, skipped } = buildProductFeed(rows, siteUrl());
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=900',
        'X-Feed-Items': String(count),
        'X-Feed-Skipped': String(skipped),
      },
      body,
    };
  } catch (err: any) {
    console.error('product-feed error', err);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      body: `Could not build product feed: ${err?.message || err}`,
    };
  }
};
