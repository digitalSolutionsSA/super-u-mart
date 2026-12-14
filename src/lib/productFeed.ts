/**
 * Builds the product XML feed (Google Merchant Center RSS 2.0 format, also
 * accepted by Meta/Facebook catalogs) from raw Supabase product rows.
 *
 * Shared by the /products.xml Netlify function and the admin
 * "Download Product XML" button, so both always produce the same feed.
 * Keep this file free of browser- or Node-only APIs.
 */

export type FeedProductRow = Record<string, any>;

export const FEED_BRAND = 'Super Ü Mart';

function num(value: unknown) {
  const v = Number(value);
  return Number.isFinite(v) ? v : 0;
}

// Mirrors productPrice in netlify/functions/utils/products.ts (what checkout charges).
function rowPrice(row: FeedProductRow) {
  if (typeof row.price === 'number') return row.price;
  if (typeof row.price === 'string' && row.price.trim() !== '') return num(row.price);
  if (typeof row.price_cents === 'number') return row.price_cents / 100;
  return 0;
}

function rowWeight(row: FeedProductRow) {
  return num(row.weight_kg ?? row.weightKg);
}

function rowCollectionOnly(row: FeedProductRow) {
  return Boolean(row.collection_only ?? row.collectionOnly ?? row.collectiononly ?? false);
}

function xml(value: unknown) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function money(value: number) {
  return `${value.toFixed(2)} ZAR`;
}

function stripHtml(text: string) {
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function rowImages(row: FeedProductRow): string[] {
  const list: string[] = [];
  const push = (v: unknown) => {
    if (typeof v !== 'string') return;
    const url = v.trim();
    if (/^https?:\/\//i.test(url) && !list.includes(url)) list.push(url);
  };
  push(row.image);
  push(row.image_url);
  push(row.imageUrl);
  let images = row.images;
  if (typeof images === 'string') {
    try {
      images = JSON.parse(images);
    } catch {
      images = [images];
    }
  }
  if (Array.isArray(images)) images.forEach(push);
  return list;
}

function rowSalePrice(row: FeedProductRow, price: number) {
  const sale = Number(row.sale_price ?? row.salePrice);
  const onSale = Boolean(row.on_sale ?? row.onSale ?? true);
  return onSale && Number.isFinite(sale) && sale > 0 && sale < price ? sale : null;
}

export function buildProductFeed(rows: FeedProductRow[], siteUrl: string) {
  const base = siteUrl.replace(/\/+$/, '');
  const items: string[] = [];
  let skipped = 0;

  for (const row of rows) {
    const id = String(row.id ?? '');
    const title = String(row.name ?? '').trim();
    const price = rowPrice(row);
    const images = rowImages(row);

    // Merchant Center rejects items without these, so leave them out of the feed.
    if (!id || !title || !(price > 0) || images.length === 0) {
      skipped++;
      continue;
    }

    const stock = Number(row.stock ?? 0);
    const description = stripHtml(String(row.description ?? '')) || title;
    const sale = rowSalePrice(row, price);
    const weight = rowWeight(row);
    const sku = String(row.sku ?? '').trim();
    const barcode = String(row.barcode ?? '').trim();
    const category = String(row.category ?? '').trim();
    const link = `${base}/shop?product=${encodeURIComponent(id)}`;

    const lines = [
      `<g:id>${xml(id)}</g:id>`,
      `<title>${xml(title.slice(0, 150))}</title>`,
      `<description>${xml(description.slice(0, 5000))}</description>`,
      `<link>${xml(link)}</link>`,
      `<g:image_link>${xml(images[0])}</g:image_link>`,
      ...images.slice(1, 11).map((img) => `<g:additional_image_link>${xml(img)}</g:additional_image_link>`),
      `<g:availability>${stock > 0 ? 'in_stock' : 'out_of_stock'}</g:availability>`,
      `<g:price>${money(price)}</g:price>`,
      sale ? `<g:sale_price>${money(sale)}</g:sale_price>` : '',
      `<g:condition>new</g:condition>`,
      `<g:brand>${xml(FEED_BRAND)}</g:brand>`,
      sku ? `<g:mpn>${xml(sku)}</g:mpn>` : '',
      /^\d{8,14}$/.test(barcode) ? `<g:gtin>${xml(barcode)}</g:gtin>` : `<g:identifier_exists>no</g:identifier_exists>`,
      category ? `<g:product_type>${xml(category)}</g:product_type>` : '',
      weight > 0 ? `<g:shipping_weight>${weight} kg</g:shipping_weight>` : '',
      rowCollectionOnly(row) ? `<g:custom_label_0>collection_only</g:custom_label_0>` : '',
    ].filter(Boolean);

    items.push(`    <item>\n      ${lines.join('\n      ')}\n    </item>`);
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${xml(FEED_BRAND)} Products</title>
    <link>${xml(base)}</link>
    <description>${xml(`${FEED_BRAND} product feed`)}</description>
${items.join('\n')}
  </channel>
</rss>
`;
  return { body, count: items.length, skipped };
}
