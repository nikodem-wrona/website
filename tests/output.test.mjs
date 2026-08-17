import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';
import { URL } from 'node:url';

async function readText(path) {
  return readFile(new URL(path, import.meta.url), 'utf8');
}

function metadataContent(html, selector, value) {
  const expression = new RegExp(
    `<meta[^>]+${selector}=["']${value}["'][^>]+content=["']([^"']+)["']`,
    'i',
  );
  const match = html.match(expression);
  assert.ok(match, `Missing metadata: ${selector}=${value}`);
  return match[1];
}

test('static HTML contains consistent canonical, social, and structured identity metadata', async () => {
  const html = await readText('../dist/index.html');
  const canonical = html.match(
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i,
  )?.[1];
  assert.ok(canonical);

  const ogUrl = metadataContent(html, 'property', 'og:url');
  const ogImage = metadataContent(html, 'property', 'og:image');
  const twitterImage = metadataContent(html, 'name', 'twitter:image');
  assert.equal(ogUrl, canonical);
  assert.equal(ogImage, twitterImage);
  assert.equal(new URL(ogImage).origin, new URL(canonical).origin);
  assert.equal(metadataContent(html, 'property', 'og:image:width'), '1200');
  assert.equal(metadataContent(html, 'property', 'og:image:height'), '630');

  const jsonLdSource = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
  )?.[1];
  assert.ok(jsonLdSource, 'Missing JSON-LD');
  const jsonLd = JSON.parse(jsonLdSource);
  const organization = jsonLd['@graph'].find(
    (entry) => entry['@type'] === 'Organization',
  );
  const founder = jsonLd['@graph'].find((entry) => entry['@type'] === 'Person');
  assert.equal(organization.founder['@id'], founder['@id']);
  assert.equal(organization.email, founder.email);
  assert.equal(organization.url, new URL(canonical).origin);

  const mailtoRecipients = [...html.matchAll(/href="mailto:([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.ok(mailtoRecipients.length >= 3);
  assert.deepEqual(new Set(mailtoRecipients), new Set([organization.email]));
});

test('share image is branded PNG output with the declared dimensions', async () => {
  const image = await readFile(
    new URL('../dist/social-card.png', import.meta.url),
  );
  assert.equal(image.toString('ascii', 1, 4), 'PNG');
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(
    (await stat(new URL('../dist/social-card.svg', import.meta.url))).size > 0,
  );
});

test('sitemap and robots expose the configured canonical origin', async () => {
  const html = await readText('../dist/index.html');
  const canonical = html.match(
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i,
  )?.[1];
  assert.ok(canonical);
  const origin = new URL(canonical).origin;

  const sitemapIndex = await readText('../dist/sitemap-index.xml');
  const sitemap = await readText('../dist/sitemap-0.xml');
  const robots = await readText('../dist/robots.txt');
  assert.match(sitemapIndex, new RegExp(`${origin}/sitemap-0\\.xml`));
  assert.match(sitemap, new RegExp(`${origin}/`));
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, new RegExp(`Sitemap: ${origin}/sitemap-index\\.xml`));
});

test('Cloudflare headers and server-independent content ship in static output', async () => {
  const html = await readText('../dist/index.html');
  const headers = await readText('../dist/_headers');

  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /Referrer-Policy: strict-origin-when-cross-origin/);
  assert.match(headers, /Permissions-Policy:/);
  assert.doesNotMatch(headers, /Content-Security-Policy:/);

  assert.match(html, /When to call us/);
  assert.match(html, /Agentic AI systems/);
  assert.match(html, /We do not sell headcount\./);
  assert.match(html, /Open email client/);
  assert.doesNotMatch(html, /<astro-island/i);
  assert.doesNotMatch(html, /<form/i);
});
